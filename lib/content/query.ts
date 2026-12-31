import type { CollectionKey } from "./collections";

export type Entry<T> = T & { id: string };

/** Shared by the server, which fills the cache, and the browser, which reads it. */
export function contentKey(key: CollectionKey) {
  return ["content", key] as const;
}
