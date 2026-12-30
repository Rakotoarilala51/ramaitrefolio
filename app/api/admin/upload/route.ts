import { fetchAsAdmin } from "@/lib/auth";

const TIMEOUT_MS = 60_000;

/** Passes the file on to the API, adding the session the browser can't read. */
export async function POST(request: Request) {
  try {
    const response = await fetchAsAdmin("uploads", {
      method: "POST",
      headers: { "Content-Type": request.headers.get("Content-Type") ?? "" },
      body: request.body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
      // Required by fetch to stream a request's body.
      duplex: "half",
    } as RequestInit);
    return Response.json(await response.json(), { status: response.status });
  } catch (error) {
    console.error(error);
    return Response.json({ message: "l'API ne répond pas" }, { status: 502 });
  }
}
