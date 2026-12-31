import type { Field } from "./collections";

export type FieldErrors = Record<string, string>;

function isSitePath(value: string) {
  return /^\/(?![/\\])/.test(value);
}

function parseUrl(value: string) {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function isLink(value: string) {
  if (isSitePath(value)) return true;
  const protocol = parseUrl(value)?.protocol;
  return protocol === "https:" || protocol === "http:";
}

/** next/image throws on hosts missing from next.config.ts: only allow the site. */
function isImage(value: string) {
  return isSitePath(value) && !/[?#]/.test(value);
}

function check(field: Field, value: string): string | null {
  switch (field.type) {
    case "number":
      return Number.isInteger(Number(value)) ? null : "Nombre entier attendu";
    case "date":
      return Number.isNaN(Date.parse(value)) ? "Date invalide" : null;
    case "email":
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : "E-mail invalide";
    case "url":
    case "file":
      return isLink(value) ? null : "Lien attendu : https://… ou /chemin";
    case "image":
      return isImage(value)
        ? null
        : "Envoie une image, ou indique un chemin comme /images/…";
    case "select":
      return field.options?.includes(value) ? null : "Choix invalide";
    default:
      return null;
  }
}

/** Reads the declared fields only: anything else in the form is ignored. */
export function parseEntry(fields: Field[], formData: FormData) {
  const data: Record<string, unknown> = {};
  const errors: FieldErrors = {};

  for (const field of fields) {
    if (field.type === "lines" || field.type === "multiselect") {
      const values = (
        field.type === "lines"
          ? String(formData.get(field.name) ?? "").split("\n")
          : formData.getAll(field.name).map(String)
      )
        .map((value) => value.trim())
        .filter(Boolean);
      if (!values.length && !field.optional) errors[field.name] = "Champ requis";
      if (
        field.type === "multiselect" &&
        values.some((value) => !field.options?.includes(value))
      ) {
        errors[field.name] = "Choix invalide";
      }
      data[field.name] = values;
      continue;
    }

    const value = String(formData.get(field.name) ?? "").trim();
    if (!value) {
      if (field.optional) data[field.name] = null;
      else errors[field.name] = "Champ requis";
      continue;
    }
    const error = check(field, value);
    if (error) errors[field.name] = error;
    data[field.name] = field.type === "number" ? Number(value) : value;
  }

  return { data, errors };
}

/** The API answers « field: explanation » for each field it refuses. */
export function readRefusal(fields: Field[], messages: string[]) {
  const errors: FieldErrors = {};
  for (const line of messages) {
    const [, name, text] = /^(\w+): (.+)$/.exec(line) ?? [];
    if (fields.some((field) => field.name === name)) errors[name] ??= text;
  }
  return errors;
}
