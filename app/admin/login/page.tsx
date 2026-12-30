import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { isAdmin } from "@/lib/auth";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-700/60 bg-zinc-800 p-6">
        <h1 className="text-xl font-bold mb-6">Backoffice</h1>
        <LoginForm />
      </div>
    </main>
  );
}
