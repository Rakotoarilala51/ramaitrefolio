import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { fetchApi, isApiConfigured } from "@/lib/api";

const COOKIE = "admin_session";

/** Calls the API as the signed-in admin. */
export async function fetchAsAdmin(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  const token = (await cookies()).get(COOKIE)?.value;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetchApi(path, { ...init, headers, cache: "no-store" });
}

/** Whether a session cookie is there, valid or not. */
export async function hasSession() {
  return (await cookies()).has(COOKIE);
}

/** The API is the judge: it knows whether the session is still valid. */
export const isAdmin = cache(async () => {
  if (!isApiConfigured() || !(await hasSession())) return false;
  const response = await fetchAsAdmin("auth/me");
  if (response.status === 401) return false;
  if (!response.ok) throw new Error(`API: auth/me answered ${response.status}`);
  return true;
});

/** Call it in every admin page: layouts do not protect them. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

/** Returns the status of the API's answer: 200 when signed in. */
export async function signIn(email: string, password: string) {
  const response = await fetchApi("auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });
  if (response.ok) {
    const { accessToken, expiresIn } = await response.json();
    (await cookies()).set(COOKIE, accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: expiresIn,
    });
  }
  return response.status;
}

export async function signOut() {
  (await cookies()).delete(COOKIE);
}
