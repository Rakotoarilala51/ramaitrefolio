"use client";

import Link from "next/link";
import {
  useDeleteEntry,
  useIsChanging,
  useMoveEntry,
} from "@/hooks/useContentMutations";
import type { CollectionKey } from "@/lib/content/collections";
import { secondaryButton } from "./styles";

export default function EntryActions({
  collection,
  id,
  name,
  isFirst,
  isLast,
}: {
  collection: CollectionKey;
  id: string;
  name: string;
  isFirst: boolean;
  isLast: boolean;
}) {
  const move = useMoveEntry(collection);
  const remove = useDeleteEntry(collection);
  // Whichever the entry: a move depends on the order of the whole list.
  const isChanging = useIsChanging(collection);

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2">
      {move.isError || remove.isError ? (
        <span role="alert" className="text-sm text-red-400">
          Échec, réessaie
        </span>
      ) : null}
      <button
        type="button"
        aria-label={`Monter ${name}`}
        disabled={isChanging || isFirst}
        onClick={() => move.mutate({ id, offset: -1 })}
        className={secondaryButton}
      >
        ↑
      </button>
      <button
        type="button"
        aria-label={`Descendre ${name}`}
        disabled={isChanging || isLast}
        onClick={() => move.mutate({ id, offset: 1 })}
        className={secondaryButton}
      >
        ↓
      </button>
      <Link
        href={`/admin/${collection}/${id}`}
        aria-label={`Modifier ${name}`}
        className={secondaryButton}
      >
        Modifier
      </Link>
      <button
        type="button"
        aria-label={`Supprimer ${name}`}
        disabled={isChanging}
        onClick={() => {
          if (window.confirm(`Supprimer « ${name} » ?`)) remove.mutate(id);
        }}
        className={`${secondaryButton} text-red-400`}
      >
        Supprimer
      </button>
    </div>
  );
}
