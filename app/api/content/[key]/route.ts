import { hasSession } from "@/lib/auth";
import { getEntries } from "@/lib/content";
import { isCollectionKey } from "@/lib/content/collections";
import { forwardChange, notFound, unreachable } from "@/lib/forward";

type Context = { params: Promise<{ key: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { key } = await params;
  if (!isCollectionKey(key)) return notFound();
  try {
    return Response.json(await getEntries(key, { fresh: await hasSession() }));
  } catch (error) {
    console.error(error);
    return unreachable();
  }
}

async function change(request: Request, { params }: Context) {
  const { key } = await params;
  if (!isCollectionKey(key)) return notFound();
  return forwardChange(request, `content/${key}`);
}

/** POST adds an entry to a list, PUT replaces content that exists once. */
export { change as POST, change as PUT };
