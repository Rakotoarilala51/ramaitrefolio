"use client";

import { primaryButton } from "@/components/admin/styles";

export default function AdminError({
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  return (
    <main className="mx-auto max-w-md space-y-4 px-4 py-24 text-center">
      <h1 className="text-xl font-bold">Le backoffice est indisponible</h1>
      <p className="text-sm text-zinc-400">
        L&apos;API ne répond pas, ou a renvoyé une erreur.
      </p>
      <button
        type="button"
        onClick={() => unstable_retry()}
        className={primaryButton}
      >
        Réessayer
      </button>
    </main>
  );
}
