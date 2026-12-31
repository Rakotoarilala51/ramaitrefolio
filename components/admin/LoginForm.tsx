"use client";

import { useLogin } from "@/hooks/useAuth";
import { inputClass, primaryButton } from "./styles";

export default function LoginForm() {
  const login = useLogin();
  // Until the next page shows, the button stays disabled.
  const pending = login.isPending || login.isSuccess;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        login.mutate({
          email: String(formData.get("email")),
          password: String(formData.get("password")),
        });
      }}
      className="space-y-4"
    >
      <div>
        <label htmlFor="email" className="block text-sm text-zinc-300 mb-1">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          autoFocus
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm text-zinc-300 mb-1">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className={inputClass}
        />
      </div>
      {login.error ? (
        <p role="alert" className="text-sm text-red-400">
          {login.error.message}
        </p>
      ) : null}
      <button disabled={pending} className={`${primaryButton} w-full`}>
        {pending ? "Connexion…" : "Se connecter"}
      </button>
    </form>
  );
}
