"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { deleteEntry, moveEntry } from "@/app/admin/actions";
import { secondaryButton } from "./styles";

export default function EntryActions({
  collection,
  id,
  name,
  isFirst,
  isLast,
}: {
  collection: string;
  id: string;
  name: string;
  isFirst: boolean;
  isLast: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function run(action: () => Promise<void>) {
    setFailed(false);
    startTransition(async () => {
      try {
        await action();
      } catch {
        setFailed(true);
      }
    });
  }

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2">
      {failed ? (
        <span role="alert" className="text-sm text-red-400">
          Échec, réessaie
        </span>
      ) : null}
      <button
        type="button"
        aria-label={`Monter ${name}`}
        disabled={pending || isFirst}
        onClick={() => run(() => moveEntry(collection, id, -1))}
        className={secondaryButton}
      >
        ↑
      </button>
      <button
        type="button"
        aria-label={`Descendre ${name}`}
        disabled={pending || isLast}
        onClick={() => run(() => moveEntry(collection, id, 1))}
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
        disabled={pending}
        onClick={() => {
          if (window.confirm(`Supprimer « ${name} » ?`)) {
            run(() => deleteEntry(collection, id));
          }
        }}
        className={`${secondaryButton} text-red-400`}
      >
        Supprimer
      </button>
    </div>
  );
}
