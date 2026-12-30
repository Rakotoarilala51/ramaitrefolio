import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Backoffice",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div lang="fr" className="min-h-screen text-zinc-100 [color-scheme:dark]">
      {children}
    </div>
  );
}
