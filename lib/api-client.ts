/** Browser side: every call goes through this site's own /api routes. */

export class ApiError extends Error {
  constructor(
    /** 0 when no answer was received. */
    readonly status: number,
    readonly messages: string[],
  ) {
    super(messages.join(", "));
    this.name = "ApiError";
  }
}

type Options = { method?: string; body?: unknown; signal?: AbortSignal };

export async function request<T>(
  path: string,
  { method = "GET", body, signal }: Options = {},
): Promise<T> {
  const isForm = body instanceof FormData;
  let response: Response;
  try {
    response = await fetch(`/api/${path}`, {
      method,
      signal,
      ...(body !== undefined && {
        body: isForm ? body : JSON.stringify(body),
        // The browser sets the type of a form itself, with its boundary.
        ...(!isForm && { headers: { "Content-Type": "application/json" } }),
      }),
    });
  } catch (error) {
    // Let TanStack Query recognise the requests it cancelled.
    if (signal?.aborted) throw error;
    throw new ApiError(0, ["Connexion impossible : réessaie dans un instant"]);
  }

  if (response.status === 204) return undefined as T;
  const content = await response.json().catch(() => null);
  if (!response.ok) {
    const message = content?.message ?? "Une erreur est survenue";
    throw new ApiError(response.status, [message].flat().map(String));
  }
  return content;
}
