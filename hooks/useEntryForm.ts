import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError } from "@/lib/api-client";
import type { CollectionKey, Field } from "@/lib/content/collections";
import {
  parseEntry,
  readRefusal,
  type FieldErrors,
} from "@/lib/content/validate";
import { useIsUploading, useSaveEntry } from "./useContentMutations";

const INVALID = "Certains champs sont à corriger";

type Outcome = { message?: string; errors?: FieldErrors };

function describeFailure(error: Error, fields: Field[]): Outcome {
  const status = error instanceof ApiError ? error.status : null;
  if (status === 404) return { message: "Cette entrée n'existe plus" };
  if (error instanceof ApiError && status === 400) {
    const errors = readRefusal(fields, error.messages);
    if (Object.keys(errors).length) return { message: INVALID, errors };
  }
  return { message: error.message };
}

/** Checks then saves an entry, and goes back to its list if it has one. */
export function useEntryForm({
  collection,
  single,
  id,
  fields,
}: {
  collection: CollectionKey;
  single: boolean;
  id: string | null;
  fields: Field[];
}) {
  const router = useRouter();
  const save = useSaveEntry(collection, { single, id });
  const isUploading = useIsUploading();
  const [invalid, setInvalid] = useState<FieldErrors | null>(null);
  const listHref = `/admin/${collection}`;

  const outcome: Outcome = invalid
    ? { message: INVALID, errors: invalid }
    : save.error
      ? describeFailure(save.error, fields)
      : { message: save.isSuccess ? "Enregistré" : undefined };

  function submit(formData: FormData) {
    const { data, errors } = parseEntry(fields, formData);
    if (Object.keys(errors).length) {
      setInvalid(errors);
      return;
    }
    setInvalid(null);
    save.mutate(data, {
      onSuccess: () => {
        if (!single) router.push(listHref);
      },
    });
  }

  return {
    submit,
    listHref,
    errors: outcome.errors,
    message: save.isPending ? "" : outcome.message,
    isSaved: save.isSuccess && !invalid,
    isSaving: save.isPending,
    canSubmit: !save.isPending && !isUploading,
  };
}
