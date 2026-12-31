import "server-only";
import { revalidateTag } from "next/cache";
import { fetchAsAdmin } from "@/lib/auth";
import { CONTENT_TAG } from "@/lib/content";

const TIMEOUT_MS = 60_000;

/** Passes a request on to the API, adding the session the browser can't read. */
export async function forward(request: Request, path: string) {
  const headers = new Headers();
  const contentType = request.headers.get("Content-Type");
  if (contentType) headers.set("Content-Type", contentType);

  try {
    const response = await fetchAsAdmin(path, {
      method: request.method,
      headers,
      body: request.body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      // Required by fetch to stream a request's body.
      duplex: "half",
    } as RequestInit);
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("Content-Type") ?? "application/json",
      },
    });
  } catch (error) {
    console.error(error);
    return unreachable();
  }
}

/** Same, for a change of content: the public pages are rebuilt on next visit. */
export async function forwardChange(request: Request, path: string) {
  const response = await forward(request, path);
  if (response.ok) revalidateTag(CONTENT_TAG, { expire: 0 });
  return response;
}

export function unreachable() {
  return Response.json(
    { message: "L'API ne répond pas : réessaie dans un instant" },
    { status: 502 },
  );
}

export function notFound() {
  return Response.json({ message: "Introuvable" }, { status: 404 });
}
