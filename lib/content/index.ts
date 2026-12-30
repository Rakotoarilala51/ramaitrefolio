import "server-only";
import { cache } from "react";
import { fetchApi, isApiConfigured } from "@/lib/api";
import type { CollectionKey, ContentMap, SingleContent } from "./collections";
import { defaults } from "./defaults";

export type Entry<T> = T & { id: string };

/** The backoffice refreshes the site itself: this covers changes made elsewhere. */
const REVALIDATE_SECONDS = 300;

async function fetchEntries(
  key: CollectionKey,
  init: RequestInit,
): Promise<Entry<object>[]> {
  const response = await fetchApi(`content/${key}`, init);
  // A single entry that was never filled in.
  if (response.status === 404) return [];
  if (!response.ok) {
    throw new Error(`API: content/${key} answered ${response.status}`);
  }
  const content = await response.json();
  return Array.isArray(content) ? content : [content];
}

const loadEntries = cache(
  async (key: CollectionKey): Promise<Entry<object>[]> => {
    if (!isApiConfigured()) {
      return defaults[key].map((data, i) => ({ ...data, id: `${key}-${i}` }));
    }
    return fetchEntries(key, { next: { revalidate: REVALIDATE_SECONDS } });
  },
);

export async function getEntries<K extends CollectionKey>(key: K) {
  return (await loadEntries(key)) as Entry<ContentMap[K]>[];
}

export async function getSingle<K extends keyof SingleContent>(
  key: K,
): Promise<ContentMap[K]> {
  const [entry] = await getEntries(key);
  return entry ?? defaults[key][0];
}

/** Current entries, straight from the API: for the backoffice. */
export async function getFreshEntries(key: CollectionKey) {
  return (await fetchEntries(key, { cache: "no-store" })) as Entry<
    Record<string, unknown>
  >[];
}
