import { isCollectionKey } from "@/lib/content/collections";
import { forwardChange, notFound } from "@/lib/forward";

type Context = { params: Promise<{ key: string; id: string }> };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

async function changeEntry(request: Request, { params }: Context) {
  const { key, id } = await params;
  if (!isCollectionKey(key) || !UUID.test(id)) return notFound();
  return forwardChange(request, `content/${key}/${id}`);
}

export { changeEntry as DELETE, changeEntry as PATCH };

/** Only `order` can be replaced: the ids of the whole list, in a new order. */
export async function PUT(request: Request, { params }: Context) {
  const { key, id } = await params;
  if (!isCollectionKey(key) || id !== "order") return notFound();
  return forwardChange(request, `content/${key}/order`);
}
