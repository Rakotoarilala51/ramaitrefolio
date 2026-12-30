import { notFound } from "next/navigation";
import EntryForm from "@/components/admin/EntryForm";
import { requireAdmin } from "@/lib/auth";
import { getFreshEntries } from "@/lib/content";
import { getCollection, isCollectionKey } from "@/lib/content/collections";

export default async function EntryPage({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}) {
  await requireAdmin();
  const { collection: key, id } = await params;
  if (!isCollectionKey(key)) notFound();
  const collection = getCollection(key);
  if (collection.single) notFound();

  const isNew = id === "new";
  const entry = isNew
    ? undefined
    : (await getFreshEntries(key)).find((item) => item.id === id);
  if (!isNew && !entry) notFound();

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">
        {collection.label} : {isNew ? "ajouter" : "modifier"}
      </h1>
      <EntryForm
        collection={key}
        id={isNew ? null : id}
        fields={collection.fields}
        values={{ ...entry }}
        backHref={`/admin/${key}`}
      />
    </>
  );
}
