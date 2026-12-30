"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isApiConfigured } from "@/lib/api";
import { fetchAsAdmin, signIn, signOut } from "@/lib/auth";
import { getFreshEntries } from "@/lib/content";
import {
  getCollection,
  isCollectionKey,
  type CollectionKey,
  type Field,
} from "@/lib/content/collections";
import { parseEntry, type FieldErrors } from "@/lib/content/validate";

export type FormState = {
  message?: string;
  success?: boolean;
  errors?: FieldErrors;
};

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const UNREACHABLE = "L'API ne répond pas : réessaie dans un instant";

/** Both values end up in the API's URL, and come from the browser. */
function checkEntry(key: string, id: string): CollectionKey {
  if (!isCollectionKey(key) || !UUID.test(id)) throw new Error("Invalid entry");
  return key;
}

/** Every public page shares the layout content, so refresh the whole site. */
function refreshSite() {
  revalidatePath("/", "layout");
}

/**
 * Returns null when the API can't be reached. No need to check the session
 * first: the API does it for each call.
 */
async function send(method: string, path: string, body?: unknown) {
  let response: Response;
  try {
    response = await fetchAsAdmin(path, {
      method,
      ...(body !== undefined && {
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }),
    });
  } catch (error) {
    console.error(error);
    return null;
  }
  if (response.status === 401) redirect("/admin/login");
  return response;
}

/** The API answers « field: explanation » for each field it refuses. */
async function describeFailure(
  response: Response,
  fields: Field[],
): Promise<FormState> {
  if (response.status === 404) return { message: "Cette entrée n'existe plus" };

  const { message } = await response.json().catch(() => ({}));
  if (response.status === 409) return { message };
  if (response.status !== 400) {
    console.error(`API: ${response.status}`, message);
    return { message: "Enregistrement impossible : erreur de l'API" };
  }

  const errors: FieldErrors = {};
  for (const line of [message].flat()) {
    const [, name, text] = /^(\w+): (.+)$/.exec(String(line)) ?? [];
    if (fields.some((field) => field.name === name)) errors[name] ??= text;
  }
  return Object.keys(errors).length
    ? { message: "Certains champs sont à corriger", errors }
    : { message: `Enregistrement refusé : ${[message].flat().join(", ")}` };
}

export async function login(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isApiConfigured()) return { message: "API_URL n'est pas définie" };

  let status: number;
  try {
    status = await signIn(
      String(formData.get("email") ?? ""),
      String(formData.get("password") ?? ""),
    );
  } catch (error) {
    console.error(error);
    return { message: UNREACHABLE };
  }

  if (status === 429) {
    return { message: "Trop de tentatives : réessaie dans une minute" };
  }
  if (status >= 500) return { message: UNREACHABLE };
  if (status !== 200) return { message: "E-mail ou mot de passe incorrect" };
  redirect("/admin");
}

export async function logout() {
  await signOut();
  redirect("/admin/login");
}

export async function saveEntry(
  key: string,
  id: string | null,
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  if (!isCollectionKey(key)) return { message: "Collection inconnue" };

  const { single, fields } = getCollection(key);
  const { data, errors } = parseEntry(fields, formData);
  if (Object.keys(errors).length) {
    return { message: "Certains champs sont à corriger", errors };
  }

  const [method, path] = single
    ? ["PUT", `content/${key}`]
    : id
      ? ["PATCH", `content/${checkEntry(key, id)}/${id}`]
      : ["POST", `content/${key}`];
  const response = await send(method, path, data);
  if (!response) return { message: UNREACHABLE };
  if (!response.ok) return describeFailure(response, fields);

  refreshSite();
  if (!single) redirect(`/admin/${key}`);
  return { success: true, message: "Enregistré" };
}

export async function deleteEntry(key: string, id: string) {
  const response = await send("DELETE", `content/${checkEntry(key, id)}/${id}`);
  // 404: already deleted, from another tab for instance.
  if (!response?.ok && response?.status !== 404) {
    throw new Error(`API: delete failed (${response?.status})`);
  }
  refreshSite();
}

export async function moveEntry(key: string, id: string, offset: -1 | 1) {
  const collection = checkEntry(key, id);

  const ids = (await getFreshEntries(collection)).map((entry) => entry.id);
  const from = ids.indexOf(id);
  const to = from + (offset === -1 ? -1 : 1);
  if (from !== -1 && to >= 0 && to < ids.length) {
    [ids[from], ids[to]] = [ids[to], ids[from]];
    const response = await send("PUT", `content/${collection}/order`, { ids });
    if (!response?.ok) {
      throw new Error(`API: order failed (${response?.status})`);
    }
  }
  refreshSite();
}
