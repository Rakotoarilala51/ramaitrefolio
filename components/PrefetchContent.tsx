import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { getEntries } from "@/lib/content";
import type { CollectionKey } from "@/lib/content/collections";
import { contentKey } from "@/lib/content/query";

/**
 * Loads content on the server for the useQuery calls below it, so that the
 * page's HTML is complete. fetchQuery, unlike prefetchQuery, reports failures:
 * an empty page must not be built and cached while the API is down.
 */
export default async function PrefetchContent({
  keys,
  children,
}: {
  keys: CollectionKey[];
  children: React.ReactNode;
}) {
  const queryClient = new QueryClient();
  await Promise.all(
    keys.map((key) =>
      queryClient.fetchQuery({
        queryKey: contentKey(key),
        queryFn: () => getEntries(key),
      }),
    ),
  );

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {children}
    </HydrationBoundary>
  );
}
