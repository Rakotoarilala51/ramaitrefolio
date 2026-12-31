import { isApiConfigured } from "@/lib/api";
import { signIn } from "@/lib/auth";
import { unreachable } from "@/lib/forward";

function refuse(status: number, message: string) {
  return Response.json({ message }, { status });
}

export async function POST(request: Request) {
  if (!isApiConfigured()) return refuse(503, "API_URL n'est pas définie");

  const { email, password } = await request.json().catch(() => ({}));
  let status: number;
  try {
    status = await signIn(String(email ?? ""), String(password ?? ""));
  } catch (error) {
    console.error(error);
    return unreachable();
  }

  if (status === 200) return new Response(null, { status: 204 });
  if (status === 429) {
    return refuse(429, "Trop de tentatives : réessaie dans une minute");
  }
  if (status >= 500) return unreachable();
  return refuse(401, "E-mail ou mot de passe incorrect");
}
