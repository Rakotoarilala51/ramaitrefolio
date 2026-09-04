"use client";

import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import Logo from "@/components/Logo";
import { navItems } from "@/data/navItems";
import { siteConfig } from "@/data/site";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <div className="flex flex-row justify-between items-center w-full">
        <Logo className="text-zinc-100" />
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="text-zinc-100 text-2xl"
        >
          <IoMenu />
        </button>
      </div>
      {open ? (
        <div className="absolute top-full left-0 right-0 mt-2 bg-zinc-800 border border-zinc-700/60 rounded-2xl p-4 flex flex-col space-y-2">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white text-sm px-4 py-2 rounded-md hover:bg-zinc-700/60"
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteConfig.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="font-medium text-white text-sm px-4 py-2 rounded-md bg-gradient-to-b from-[#464d55] to-[#25292e] hover:opacity-80"
          >
            Download CV
          </a>
        </div>
      ) : null}
    </div>
  );
}