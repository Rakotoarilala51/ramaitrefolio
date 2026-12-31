import { secondaryButton } from "./styles";

/** Shown in place of content that is loading, or that could not be loaded. */
export default function QueryStatus({
  error,
  onRetry,
}: {
  error: Error | null;
  onRetry: () => void;
}) {
  if (!error) {
    return (
      <p role="status" className="text-sm text-zinc-400">
        Chargement…
      </p>
    );
  }
  return (
    <div role="alert" className="space-y-3 text-sm text-red-400">
      <p>{error.message}</p>
      <button type="button" onClick={onRetry} className={secondaryButton}>
        Réessayer
      </button>
    </div>
  );
}
