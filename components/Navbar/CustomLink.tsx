"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function CustomLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link href={href} className={`portfolio-nav-link text-white text-sm relative ${className}`}>
      {active ? (
        <span className="absolute inset-0 rounded-md bg-zinc-700/60" />
      ) : null}
      <span className="relative z-10 px-2 py-2 inline-block">{children}</span>
    </Link>
  );
}