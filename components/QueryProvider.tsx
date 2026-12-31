"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState } from "react";
import { ApiError } from "@/lib/api-client";

const STALE_MS = 5 * 60 * 1000;
const LOGIN_PATH = "/admin/login";

/** The session ended while the backoffice was open. */
function redirectToLogin(error: Error) {
  const { pathname } = window.location;
  if (
    error instanceof ApiError &&
    error.status === 401 &&
    pathname.startsWith("/admin") &&
    pathname !== LOGIN_PATH
  ) {
    window.location.assign(LOGIN_PATH);
  }
}

function isRefusal(error: Error) {
  return error instanceof ApiError && error.status >= 400 && error.status < 500;
}

function createQueryClient() {
  return new QueryClient({
    queryCache: new QueryCache({ onError: redirectToLogin }),
    mutationCache: new MutationCache({ onError: redirectToLogin }),
    defaultOptions: {
      queries: {
        staleTime: STALE_MS,
        refetchOnWindowFocus: false,
        retry: (failures, error) => failures < 2 && !isRefusal(error),
      },
    },
  });
}

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [queryClient] = useState(createQueryClient);
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
