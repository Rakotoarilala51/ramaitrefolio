import { notFound } from "next/navigation";
import EntryEditor from "@/components/admin/EntryEditor";
import EntryForm from "@/components/admin/EntryForm";
import { requireAdmin } from "@/lib/auth";
import { getCollection, isCollectionKey } from "@/lib/content/collections";

export default async function EntryPage({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}) {
  await requireAdmin();
  const { collection: key, id } = await params;
  if (!isCollectionKey(key)) notFound();
  const { label, single, fields } = getCollection(key);
  if (single) notFound();

  const isNew = id === "new";
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">
        {label} : {isNew ? "ajouter" : "modifier"}
      </h1>
      {isNew ? (
        <EntryForm
          collection={key}
          single={false}
          id={null}
          fields={fields}
          values={{}}
        />
      ) : (
        <EntryEditor collection={key} fields={fields} id={id} />
      )}
    </>
  );
}
