"use client";

import { useAdminEntries } from "@/hooks/useContent";
import type { CollectionKey } from "@/lib/content/collections";
import EntryActions from "./EntryActions";
import QueryStatus from "./QueryStatus";

function preview(value: unknown) {
  return Array.isArray(value) ? value.join(" · ") : String(value ?? "");
}

export default function EntryList({
  collection,
  title,
  subtitle,
}: {
  collection: CollectionKey;
  /** Names of the fields that sum up an entry. */
  title: string;
  subtitle?: string;
}) {
  const { data: entries, error, refetch } = useAdminEntries(collection);

  if (!entries) {
    return <QueryStatus error={error} onRetry={() => void refetch()} />;
  }
  if (!entries.length) {
    return (
      <p className="rounded-2xl border border-dashed border-zinc-700 p-8 text-center text-sm text-zinc-400">
        Aucune entrée pour le moment.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800">
      {entries.map((entry, index) => (
        <li
          key={entry.id}
          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0">
            <p className="font-medium">{preview(entry[title])}</p>
            {subtitle ? (
              <p className="truncate text-sm text-zinc-400">
                {preview(entry[subtitle])}
              </p>
            ) : null}
          </div>
          <EntryActions
            collection={collection}
            id={entry.id}
            name={preview(entry[title])}
            isFirst={index === 0}
            isLast={index === entries.length - 1}
          />
        </li>
      ))}
    </ul>
  );
}
