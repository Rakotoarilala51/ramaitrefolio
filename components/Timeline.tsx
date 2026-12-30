"use client";
import { HiOutlineCheckCircle } from "react-icons/hi";
import type { TimelineItem } from "@/data/timeline";

export default function Timeline({ timeline }: { timeline: (TimelineItem & { id: string })[] }) {
  return (
    <div className="max-w-3xl mx-auto divide-zinc-800 relative">
      <div className="absolute h-full w-[4px] bg-gradient-to-b from-transparent via-cyan-500 to:transparent -left-4 md:-left-10" />
      {timeline.map((item) => (
        <div key={item.id} className="border-b border-zinc-800">
          <h1 className="text-xl font-bold text-zinc-200 my-8 relative">
            <div className="h-3 md:h-4 w-3 md:w-4 border-2 border-cyan-500 bg-zinc-800 rounded-full absolute -left-[20px] md:-left-[46px] top-2 md:top-1" />
            {item.year}
          </h1>
          <div className="mb-8">
            {item.items.map((text, i) => (
              <div key={i} className="flex flex-row space-x-2 items-start my-2">
                <HiOutlineCheckCircle className="text-cyan-500 mt-[3px] flex-shrink-0" />
                <span className="text-zinc-400 text-sm md:text-base">{text}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
