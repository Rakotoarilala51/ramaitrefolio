import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Reveals the children of the element, given `ref`, as they scroll into view. */
export function useReveal<T extends HTMLElement>(children: React.ReactNode) {
  const ref = useRef<T>(null);
  const pathname = usePathname();

  useEffect(() => {
    const root = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || motion.matches || !("IntersectionObserver" in window)) return;

    const targets = Array.from(root.children);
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

  return ref;
}
