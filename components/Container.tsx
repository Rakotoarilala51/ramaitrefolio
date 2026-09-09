"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function Container({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const main = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!main || motion.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(main.children);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute("data-reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -24px 0px" },
    );

    // Only hide offscreen sections, keeping the initial render readable.
    targets.forEach((target) => {
      if (target.getBoundingClientRect().top >= window.innerHeight) {
        target.setAttribute("data-reveal-pending", "");
        observer.observe(target);
      }
    });

    const revealAll = () => {
      if (motion.matches) {
        observer.disconnect();
        targets.forEach((target) =>
          target.removeAttribute("data-reveal-pending"),
        );
      }
    };
    motion.addEventListener("change", revealAll);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", revealAll);
      targets.forEach((target) =>
        target.removeAttribute("data-reveal-pending"),
      );
    };
  }, [pathname, children]);

  return (
    <main
      ref={ref}
      className="portfolio-content min-h-screen antialiased bg-zinc-900"
    >
      {children}
    </main>
  );
}
