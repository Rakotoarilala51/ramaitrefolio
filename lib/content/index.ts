import "server-only";
import { fetchApi, isApiConfigured } from "@/lib/api";
import { collections, type CollectionKey, type ContentMap } from "./collections";
import { defaults } from "./defaults";
import type { Entry } from "./query";

/** Expired after each change made in the backoffice. */
export const CONTENT_TAG = "content";

/** Covers the changes made straight through the API. */
const REVALIDATE_SECONDS = 300;

function getDefaults(key: CollectionKey) {
  return defaults[key].map((data, i) => ({ ...data, id: `${key}-${i}` }));
}

/**
 * Entries of a collection; content that exists once comes as a single entry.
 * `fresh` skips the cache, for the backoffice.
 */
export async function getEntries<K extends CollectionKey>(
  key: K,
  { fresh = false } = {},
) {
  return (await loadEntries(key, fresh)) as Entry<ContentMap[K]>[];
}

async function loadEntries(key: CollectionKey, fresh: boolean) {
  if (!isApiConfigured()) return getDefaults(key);

  const response = await fetchApi(
    `content/${key}`,
    fresh
      ? { cache: "no-store" }
      : { next: { revalidate: REVALIDATE_SECONDS, tags: [CONTENT_TAG] } },
  );
  // Content that was never filled in.
  if (response.status === 404 && collections[key].single) {
    return getDefaults(key);
  }
  if (!response.ok) {
    throw new Error(`API: content/${key} answered ${response.status}`);
  }
  const content = await response.json();
  return Array.isArray(content) ? content : [content];
}
