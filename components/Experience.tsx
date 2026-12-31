"use client";

import Image from "next/image";
import { BsCheck2 } from "react-icons/bs";
import { useEntries } from "@/hooks/useContent";
import { useUiStore } from "@/hooks/useUiStore";

export default function Experience() {
  const { data: workExperience = [] } = useEntries("experience");
  const selectedId = useUiStore((state) => state.selectedJobId);
  const selectJob = useUiStore((state) => state.selectJob);
  const current =
    workExperience.find((job) => job.id === selectedId) ?? workExperience[0];
  if (!current) return null;

  return (
    <div className="max-w-5xl mx-auto px-8">
      <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto mt-20 md:mt-40">
        Work Experience
      </h1>
      <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-4 leading-loose tracking-wide">
        A look at where I&apos;ve been and what I&apos;ve built as an intern.
      </p>
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-2 mt-20 max-w-2xl mx-auto">
        <div className="flex flex-row md:flex-col relative overflow-x-auto md:overflow-x-visible">
          <div className="absolute -left-6 w-px h-full bg-zinc-800 overflow-hidden hidden md:block">
            <span className="absolute z-20 h-[0.1rem] w-[0.1rem] rounded-[9999px] bg-blue-700 shadow-[0_0_0_1px_#ffffff10] rotate-[180deg] before:bg-gradient-to-l before:from-transparent before:via-blue-500 before:to-cyan-500" />
          </div>
          {workExperience.map((job) => (
            <div key={job.id} className="relative my-2">
              <button
                onClick={() => selectJob(job.id)}
                className={`px-4 py-2 text-zinc-400 relative z-20 min-w-28 w-full text-left rounded-md flex flex-row space-x-2 items-center group ${
                  job.id === current.id ? "bg-zinc-800" : ""
                }`}
              >
                <div className="bg-gradient-to-br from-zinc-700 to-zinc-800 p-1 h-6 w-6 flex items-center justify-center rounded-full">
                  <Image
                    src={job.logo}
                    alt={job.company}
                    width={12}
                    height={12}
                    className="flex-shrink-0 transition duration-200"
                  />
                </div>
                <span>{job.company}</span>
              </button>
            </div>
          ))}
        </div>
        <div className="md:pl-10 flex-1">
          <div className="flex flex-col space-y-4">
            <div className="flex flex-col space-y-2">
              <h1 className="text-2xl font-bold text-zinc-100">
                {current.title}{" "}
                <span className="text-cyan-500">@ {current.company}</span>
              </h1>
              <div className="text-zinc-400 text-sm tracking-widest">
                {current.period}
              </div>
              <p className="text-zinc-400 text-sm">{current.location}</p>
              <div>
                {current.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex flex-row space-x-2 items-start my-2"
                  >
                    <BsCheck2 className="text-cyan-500 mt-[3px] flex-shrink-0" />
                    <span className="text-zinc-400 text-sm">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}