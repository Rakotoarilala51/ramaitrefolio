import Link from "next/link";
import { notFound } from "next/navigation";
import EntryActions from "@/components/admin/EntryActions";
import EntryForm from "@/components/admin/EntryForm";
import { primaryButton } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/auth";
import { getFreshEntries } from "@/lib/content";
import { getCollection, isCollectionKey } from "@/lib/content/collections";
import { defaults } from "@/lib/content/defaults";

function preview(value: unknown) {
  return Array.isArray(value) ? value.join(" · ") : String(value ?? "");
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  await requireAdmin();
  const { collection: key } = await params;
  if (!isCollectionKey(key)) notFound();

  const collection = getCollection(key);
  const entries = await getFreshEntries(key);

  if (collection.single) {
    const entry = entries.at(0);
    return (
      <>
        <h1 className="text-2xl font-bold mb-6">{collection.label}</h1>
        <EntryForm
          key={entry?.id ?? "new"}
          collection={key}
          id={entry?.id ?? null}
          fields={collection.fields}
          values={entry ?? { ...defaults[key][0] }}
        />
      </>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">{collection.label}</h1>
        <Link href={`/admin/${key}/new`} className={primaryButton}>
          Ajouter
        </Link>
      </div>
      {entries.length ? (
        <ul className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800">
          {entries.map((entry, index) => (
            <li
              key={entry.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <p className="font-medium">{preview(entry[collection.title])}</p>
                {collection.subtitle ? (
                  <p className="truncate text-sm text-zinc-400">
                    {preview(entry[collection.subtitle])}
                  </p>
                ) : null}
              </div>
              <EntryActions
                collection={key}
                id={entry.id}
                name={preview(entry[collection.title])}
                isFirst={index === 0}
                isLast={index === entries.length - 1}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-dashed border-zinc-700 p-8 text-center text-sm text-zinc-400">
          Aucune entrée pour le moment.
        </p>
      )}
    </>
  );
}
