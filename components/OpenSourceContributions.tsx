"use client";

import { AiOutlinePullRequest } from "react-icons/ai";
import { useEntries } from "@/hooks/useContent";

const statusStyles: Record<string, string> = {
  Open: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30",
  Merged: "text-green-400 bg-green-500/10 border-green-500/30",
  Committed: "text-zinc-300 bg-zinc-500/10 border-zinc-500/30",
};

export default function OpenSourceContributions() {
  const { data: contributions = [] } = useEntries("contributions");

  return (
    <div className="max-w-5xl mx-auto px-8 relative mb-20 overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-20 mx-auto">
        {contributions.map((contribution) => (
          <a
            key={contribution.id}
            href={contribution.prUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-2xl border border-zinc-800 shadow-sm p-4 bg-gradient-to-b from-zinc-800 to-zinc-900 flex flex-col justify-between h-full"
          >
            <div className="relative z-50 flex flex-col justify-between h-full">
              <div>
                <h2 className="text-base text-zinc-100 font-bold group-hover:text-cyan-500 transition duration-200">
                  {contribution.repo}
                </h2>
                <p className="text-zinc-500 text-xs font-medium mt-3 tracking-wide">
                  {contribution.prTitle}
                </p>
                <p className="text-zinc-400 font-normal text-sm leading-loose mt-4 tracking-wide">
                  {contribution.description}
                </p>
              </div>
              <div className="mt-4 flex flex-row items-center justify-between text-zinc-500">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusStyles[contribution.status]}`}
                >
                  <AiOutlinePullRequest className="h-3.5 w-3.5" />
                  {contribution.status}
                </span>
                <span className="text-zinc-400 text-xs group-hover:text-cyan-500 transition duration-200">
                  View PR
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}