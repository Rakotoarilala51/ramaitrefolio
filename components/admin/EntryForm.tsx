"use client";

import Link from "next/link";
import { useEntryForm } from "@/hooks/useEntryForm";
import type { CollectionKey, Field } from "@/lib/content/collections";
import UploadInput from "./UploadInput";
import { inputClass, primaryButton, secondaryButton } from "./styles";

const inputTypes: Partial<Record<Field["type"], string>> = {
  number: "number",
  date: "date",
  email: "email",
};

function FieldInput({
  field,
  value,
  describedBy,
}: {
  field: Field;
  value: unknown;
  describedBy?: string;
}) {
  const id = `field-${field.name}`;
  const common = {
    id,
    name: field.name,
    "aria-describedby": describedBy,
    className: inputClass,
  };

  switch (field.type) {
    case "textarea":
      return <textarea {...common} rows={5} defaultValue={String(value ?? "")} />;
    case "lines":
      return (
        <textarea
          {...common}
          rows={5}
          defaultValue={Array.isArray(value) ? value.join("\n") : ""}
        />
      );
    case "select":
      return (
        <select {...common} defaultValue={String(value ?? field.options?.[0])}>
          {field.options?.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      );
    case "multiselect":
      return (
        <div className="flex flex-wrap gap-2">
          {field.options?.map((option) => (
            <label
              key={option}
              className="cursor-pointer rounded-full border border-zinc-700 px-3 py-1 text-sm text-zinc-400 has-checked:border-cyan-500 has-checked:text-cyan-500 has-focus-visible:outline-2 has-focus-visible:outline-cyan-500"
            >
              <input
                type="checkbox"
                name={field.name}
                value={option}
                defaultChecked={Array.isArray(value) && value.includes(option)}
                className="sr-only"
              />
              {option}
            </label>
          ))}
        </div>
      );
    case "image":
    case "file":
      return (
        <UploadInput
          id={id}
          name={field.name}
          kind={field.type}
          defaultValue={String(value ?? "")}
          describedBy={describedBy}
        />
      );
    default:
      return (
        <input
          {...common}
          type={inputTypes[field.type] ?? "text"}
          defaultValue={String(value ?? "")}
        />
      );
  }
}

export default function EntryForm({
  collection,
  single,
  id,
  fields,
  values,
}: {
  collection: CollectionKey;
  /** Content that exists once, rather than an entry of a list. */
  single: boolean;
  /** Null for a new entry. */
  id: string | null;
  fields: Field[];
  values: Record<string, unknown>;
}) {
  const form = useEntryForm({ collection, single, id, fields });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        form.submit(new FormData(event.currentTarget));
      }}
      className="max-w-2xl space-y-6"
    >
      {fields.map((field) => {
        const error = form.errors?.[field.name];
        const hint = [
          field.hint,
          field.type === "lines" ? "Une ligne par élément" : null,
        ]
          .filter(Boolean)
          .join(". ");
        const describedBy = error || hint ? `help-${field.name}` : undefined;
        const label = (
          <>
            {field.label}
            {field.optional ? (
              <span className="text-zinc-500"> (facultatif)</span>
            ) : null}
          </>
        );
        const labelClass = "block text-sm font-medium text-zinc-300 mb-2";
        const content = (
          <>
            <FieldInput
              field={field}
              value={values[field.name]}
              describedBy={describedBy}
            />
            {describedBy ? (
              <p
                id={describedBy}
                className={`mt-1 text-sm ${error ? "text-red-400" : "text-zinc-500"}`}
              >
                {error ?? hint}
              </p>
            ) : null}
          </>
        );

        return field.type === "multiselect" ? (
          <fieldset key={field.name}>
            <legend className={labelClass}>{label}</legend>
            {content}
          </fieldset>
        ) : (
          <div key={field.name}>
            <label htmlFor={`field-${field.name}`} className={labelClass}>
              {label}
            </label>
            {content}
          </div>
        );
      })}

      <div className="flex items-center gap-3">
        <button disabled={!form.canSubmit} className={primaryButton}>
          {form.isSaving ? "Enregistrement…" : "Enregistrer"}
        </button>
        {single ? null : (
          <Link href={form.listHref} className={secondaryButton}>
            Annuler
          </Link>
        )}
        <p
          role="status"
          className={`text-sm ${form.isSaved ? "text-green-400" : "text-red-400"}`}
        >
          {form.message}
        </p>
      </div>
    </form>
  );
}
