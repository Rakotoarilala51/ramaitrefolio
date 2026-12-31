import {
  useIsMutating,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { ApiError, request } from "@/lib/api-client";
import type { CollectionKey } from "@/lib/content/collections";
import { contentKey, type Entry } from "@/lib/content/query";

const UPLOAD_KEY = ["upload"];
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

type Data = Record<string, unknown>;

/** Replaces content that exists once, updates the entry `id`, or adds one. */
export function useSaveEntry(
  key: CollectionKey,
  { single, id }: { single: boolean; id: string | null },
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: contentKey(key),
    mutationFn: (body: Data) => {
      if (single) return request(`content/${key}`, { method: "PUT", body });
      return id
        ? request(`content/${key}/${id}`, { method: "PATCH", body })
        : request(`content/${key}`, { method: "POST", body });
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: contentKey(key) }),
  });
}

export function useDeleteEntry(key: CollectionKey) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: contentKey(key),
    mutationFn: async (id: string) => {
      try {
        await request(`content/${key}/${id}`, { method: "DELETE" });
      } catch (error) {
        // Already deleted, from another tab for instance.
        if (!(error instanceof ApiError && error.status === 404)) throw error;
      }
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: contentKey(key) }),
  });
}

export function useMoveEntry(key: CollectionKey) {
  const queryClient = useQueryClient();
  const queryKey = contentKey(key);
  return useMutation({
    mutationKey: queryKey,
    mutationFn: ({ id, offset }: { id: string; offset: -1 | 1 }) => {
      const entries = queryClient.getQueryData<Entry<Data>[]>(queryKey) ?? [];
      const ids = entries.map((entry) => entry.id);
      const from = ids.indexOf(id);
      [ids[from], ids[from + offset]] = [ids[from + offset], ids[from]];
      return request<Entry<Data>[]>(`content/${key}/order`, {
        method: "PUT",
        body: { ids },
      });
    },
    onSuccess: (entries) => queryClient.setQueryData(queryKey, entries),
    // The list probably changed elsewhere: show its current state.
    onError: () => queryClient.invalidateQueries({ queryKey }),
  });
}

/** True while an entry of the collection is being changed. */
export function useIsChanging(key: CollectionKey) {
  return useIsMutating({ mutationKey: contentKey(key) }) > 0;
}

/** Resolves to the address of the file on the site. */
export function useUploadFile() {
  return useMutation({
    mutationKey: UPLOAD_KEY,
    mutationFn: async (file: File) => {
      if (file.size > MAX_UPLOAD_BYTES) {
        throw new ApiError(413, ["10 Mo maximum"]);
      }
      const body = new FormData();
      body.append("file", file);
      const { url } = await request<{ url: string }>("uploads", {
        method: "POST",
        body,
      });
      return url;
    },
  });
}

export function useIsUploading() {
  return useIsMutating({ mutationKey: UPLOAD_KEY }) > 0;
}
