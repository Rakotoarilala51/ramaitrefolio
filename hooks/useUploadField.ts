import { useState } from "react";
import { useUploadFile } from "./useContentMutations";

/** Address of a file, typed by hand or filled in by sending the file. */
export function useUploadField(defaultValue: string) {
  const [value, setValue] = useState(defaultValue);
  const upload = useUploadFile();
  const status = upload.isPending
    ? "Envoi en cours…"
    : upload.isError
      ? `Échec de l'envoi : ${upload.error.message}`
      : upload.isSuccess
        ? "Fichier envoyé, pense à enregistrer."
        : "";

  return {
    value,
    setValue,
    status,
    sendFile: (file: File) => upload.mutate(file, { onSuccess: setValue }),
  };
}
