"use client";

import Image from "next/image";
import { useState } from "react";
import { inputClass } from "./styles";

const MAX_BYTES = 10 * 1024 * 1024;

async function upload(file: File) {
  if (file.size > MAX_BYTES) throw new Error("10 Mo maximum");

  const body = new FormData();
  body.append("file", file);
  const response = await fetch("/api/admin/upload", { method: "POST", body });
  const { url, message } = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(message ?? "réessaie dans un instant");
  return url as string;
}

export default function UploadInput({
  id,
  name,
  kind,
  defaultValue,
  describedBy,
  onUploading,
}: {
  id: string;
  name: string;
  kind: "image" | "file";
  defaultValue: string;
  describedBy?: string;
  onUploading: (uploading: boolean) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [status, setStatus] = useState("");

  async function handleFile(file: File) {
    setStatus("Envoi en cours…");
    onUploading(true);
    try {
      setValue(await upload(file));
      setStatus("Fichier envoyé, pense à enregistrer.");
    } catch (error) {
      console.error(error);
      setStatus(
        `Échec de l'envoi : ${error instanceof Error ? error.message : "réessaie"}`,
      );
    } finally {
      onUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      {kind === "image" && /^\/(?!\/)/.test(value) ? (
        <Image
          src={value}
          alt=""
          width={160}
          height={90}
          unoptimized
          className="h-24 w-auto rounded-lg border border-zinc-700 object-contain"
        />
      ) : null}
      <input
        id={id}
        name={name}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        aria-describedby={describedBy}
        className={inputClass}
      />
      <input
        type="file"
        aria-label="Envoyer un fichier"
        accept={
          kind === "image"
            ? "image/png,image/jpeg,image/webp,image/avif,image/gif"
            : "application/pdf"
        }
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void handleFile(file);
        }}
        className="block text-sm text-zinc-400 file:mr-3 file:rounded-lg file:border file:border-zinc-700 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-zinc-300"
      />
      <p role="status" className="text-sm text-zinc-400">
        {status}
      </p>
    </div>
  );
}
