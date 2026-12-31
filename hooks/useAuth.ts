import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { request } from "@/lib/api-client";

export function useLogin() {
  const router = useRouter();
  return useMutation({
    mutationFn: (credentials: { email: string; password: string }) =>
      request<void>("auth/login", { method: "POST", body: credentials }),
    onSuccess: () => router.replace("/admin"),
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => request<void>("auth/logout", { method: "POST" }),
    onSuccess: () => {
      queryClient.clear();
      router.replace("/admin/login");
    },
  });
}
