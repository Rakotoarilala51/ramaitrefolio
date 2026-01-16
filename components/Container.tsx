export default function Container({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen antialiased bg-zinc-900">{children}</main>
  );
}