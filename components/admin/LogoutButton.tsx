"use client";

import { useLogout } from "@/hooks/useAuth";
import { secondaryButton } from "./styles";

export default function LogoutButton() {
  const logout = useLogout();

  return (
    <button
      type="button"
      disabled={logout.isPending}
      onClick={() => logout.mutate()}
      className={secondaryButton}
    >
      {logout.isError ? "Échec, réessaie" : "Déconnexion"}
    </button>
  );
}
