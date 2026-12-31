"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { socialIcons } from "@/components/socialIcons";
import { useEntries, useSingle } from "@/hooks/useContent";

export default function Footer({ year }: { year: number }) {
  const { data: siteConfig } = useSingle("site");
  const { data: navItems = [] } = useEntries("navItems");
  const { data: socials = [] } = useEntries("socials");
  if (!siteConfig) return null;

  return (
    <div className="border-t border-slate-900/5 py-10 max-w-6xl mx-auto px-8">
      <div className="flex flex-col justify-center items-center py-10">
        <Logo site={siteConfig} className="text-white text-xl" />
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="text-zinc-100 text-sm relative"
            >
              <span className="relative z-10 px-2 py-2 inline-block">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
        <p className="text-zinc-200 text-sm font-light text-center mt-8 border-t border-zinc-800 pt-4">
          © {year} {siteConfig.footerNote}
        </p>
        <div className="flex flex-row justify-center space-x-2 mt-2">
          {socials.map((social) => {
            const Icon = socialIcons[social.icon];
            return (
              <a
                key={social.id}
                href={social.href}
                className="text-zinc-500 text-sm relative"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="relative z-10 px-2 py-2 inline-block">
                  <Icon className="h-5 w-5 hover:text-primary transition duration-150" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}