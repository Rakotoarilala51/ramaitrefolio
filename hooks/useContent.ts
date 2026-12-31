import { useQuery } from "@tanstack/react-query";
import { request } from "@/lib/api-client";
import type {
  CollectionKey,
  ContentMap,
  SingleContent,
} from "@/lib/content/collections";
import { contentKey, type Entry } from "@/lib/content/query";

function contentQuery<K extends CollectionKey>(key: K) {
  return {
    queryKey: contentKey(key),
    queryFn: ({ signal }: { signal: AbortSignal }) =>
      request<Entry<ContentMap[K]>[]>(`content/${key}`, { signal }),
  };
}

/** Entries of an ordered collection. */
export function useEntries<K extends CollectionKey>(key: K) {
  return useQuery(contentQuery(key));
}

/** Content that exists exactly once. */
export function useSingle<K extends keyof SingleContent>(key: K) {
  return useQuery({ ...contentQuery(key), select: ([entry]) => entry });
}

/** Any collection, always checked against the API: for the backoffice. */
export function useAdminEntries(key: CollectionKey) {
  return useQuery({
    queryKey: contentKey(key),
    queryFn: ({ signal }) =>
      request<Entry<Record<string, unknown>>[]>(`content/${key}`, { signal }),
    staleTime: 0,
  });
}
