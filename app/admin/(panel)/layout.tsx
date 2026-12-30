import Link from "next/link";
import { logout } from "@/app/admin/actions";
import AdminNav from "@/components/admin/AdminNav";
import { secondaryButton } from "@/components/admin/styles";
import { requireAdmin } from "@/lib/auth";
import { collectionKeys, collections } from "@/lib/content/collections";

export default async function PanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await requireAdmin();

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
      <header className="flex items-center justify-between gap-4 mb-8">
        <Link href="/admin" className="font-bold">
          Backoffice
        </Link>
        <div className="flex items-center gap-2">
          <a href="/" target="_blank" className={secondaryButton}>
            Voir le site
          </a>
          <form action={logout}>
            <button className={secondaryButton}>Déconnexion</button>
          </form>
        </div>
      </header>
      <div className="grid gap-8 md:grid-cols-[12rem_minmax(0,1fr)]">
        <AdminNav
          items={collectionKeys.map((key) => ({
            href: `/admin/${key}`,
            label: collections[key].label,
          }))}
        />
        <main>{children}</main>
      </div>
    </div>
  );
}
