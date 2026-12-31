"use client";

import Image from "next/image";
import { useUploadField } from "@/hooks/useUploadField";
import { inputClass } from "./styles";

export default function UploadInput({
  id,
  name,
  kind,
  defaultValue,
  describedBy,
}: {
  id: string;
  name: string;
  kind: "image" | "file";
  defaultValue: string;
  describedBy?: string;
}) {
  const { value, setValue, status, sendFile } = useUploadField(defaultValue);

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
          if (file) sendFile(file);
        }}
        className="block text-sm text-zinc-400 file:mr-3 file:rounded-lg file:border file:border-zinc-700 file:bg-zinc-800 file:px-3 file:py-1.5 file:text-zinc-300"
      />
      <p role="status" className="text-sm text-zinc-400">
        {status}
      </p>
    </div>
  );
}
