"use client";

import Link from "next/link";
import { useAdminEntries } from "@/hooks/useContent";
import type { CollectionKey, Field } from "@/lib/content/collections";
import EntryForm from "./EntryForm";
import QueryStatus from "./QueryStatus";
import { secondaryButton } from "./styles";

/** Loads the entry to edit: the one named `id`, or the only one there is. */
export default function EntryEditor({
  collection,
  fields,
  id,
}: {
  collection: CollectionKey;
  fields: Field[];
  id?: string;
}) {
  const { data, error, refetch, isFetchedAfterMount } =
    useAdminEntries(collection);

  // The form keeps its first values: don't give it any from an older visit.
  if (!data || !isFetchedAfterMount) {
    return <QueryStatus error={error} onRetry={() => void refetch()} />;
  }

  const entry = id ? data.find((item) => item.id === id) : data[0];
  if (!entry) {
    return (
      <div className="space-y-4 text-sm text-zinc-400">
        <p>Cette entrée n&apos;existe plus.</p>
        <Link href={`/admin/${collection}`} className={secondaryButton}>
          Retour à la liste
        </Link>
      </div>
    );
  }
  return (
    <EntryForm
      collection={collection}
      single={!id}
      id={id ?? null}
      fields={fields}
      values={entry}
    />
  );
}
