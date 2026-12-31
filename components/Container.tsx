"use client";

import { useReveal } from "@/hooks/useReveal";

export default function Container({ children }: { children: React.ReactNode }) {
  const ref = useReveal<HTMLElement>(children);

  return (
    <main
      ref={ref}
      className="portfolio-content min-h-screen antialiased bg-zinc-900"
    >
      {children}
    </main>
  );
}
