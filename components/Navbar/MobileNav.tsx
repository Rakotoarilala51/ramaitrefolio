"use client";

import { IoMenu } from "react-icons/io5";
import Logo from "@/components/Logo";
import { useUiStore } from "@/hooks/useUiStore";
import type { NavProps } from "./Navbar";

export default function MobileNav({ site, navItems }: NavProps) {
  const isOpen = useUiStore((state) => state.isMenuOpen);
  const toggle = useUiStore((state) => state.toggleMenu);
  const close = useUiStore((state) => state.closeMenu);

  return (
    <div className="relative w-full">
      <div className="flex flex-row justify-between items-center w-full">
        <Logo site={site} className="text-zinc-100" />
        <button
          onClick={toggle}
          aria-label="Toggle menu"
          className="text-zinc-100 text-2xl"
        >
          <IoMenu />
        </button>
      </div>
      {isOpen ? (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 flex flex-col space-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={close}
              className="text-white text-sm px-4 py-2 rounded-md hover:bg-zinc-700/60"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="font-medium text-white text-sm px-4 py-2 rounded-md bg-gradient-to-b from-[#464d55] to-[#25292e] hover:opacity-80"
          >
            Download CV
          </a>
        </div>
      ) : null}
    </div>
  );
}