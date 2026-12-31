"use client";

import { stack } from "@/constants/stack";
import { useEntries } from "@/hooks/useContent";

export default function TechStack() {
  const { data: techStack = [] } = useEntries("techStack");

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {techStack.map(({ id, name: tech }) => {
        const Icon = stack[tech];
        if (!Icon) return null;
        return (
          <div
            key={id}
            className="portfolio-tech group rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-800/60 to-zinc-900/40 p-5 flex flex-col items-center gap-3 hover:border-zinc-700 transition duration-200"
          >
            <Icon className="h-8 w-8 text-zinc-300 group-hover:text-cyan-500 transition duration-200" />
            <span className="text-sm text-zinc-300 font-medium tracking-wide">
              {tech}
            </span>
          </div>
        );
      })}
    </div>
  );
}