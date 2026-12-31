import Link from "next/link";
import { notFound } from "next/navigation";
import EntryEditor from "@/components/admin/EntryEditor";
import EntryList from "@/components/admin/EntryList";
import { primaryButton } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/auth";
import { getCollection, isCollectionKey } from "@/lib/content/collections";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  await requireAdmin();
  const { collection: key } = await params;
  if (!isCollectionKey(key)) notFound();

  const { label, single, title, subtitle, fields } = getCollection(key);

  if (single) {
    return (
      <>
        <h1 className="text-2xl font-bold mb-6">{label}</h1>
        <EntryEditor key={key} collection={key} fields={fields} />
      </>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold">{label}</h1>
        <Link href={`/admin/${key}/new`} className={primaryButton}>
          Ajouter
        </Link>
      </div>
      <EntryList key={key} collection={key} title={title} subtitle={subtitle} />
    </>
  );
}
