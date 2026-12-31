"use client";

import Image from "next/image";
import { BsTerminal } from "react-icons/bs";
import { FiExternalLink } from "react-icons/fi";
import { useEntries } from "@/hooks/useContent";
import { stack } from "@/constants/stack";

export default function Projects() {
  const { data: projects = [] } = useEntries("projects");

  return (
    <div className="max-w-5xl mx-auto px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">
        {projects.map((project) => (
          <div key={project.id} className="relative group block p-2">
            <div className="portfolio-card rounded-2xl overflow-hidden bg-zinc-800 border border-transparent group-hover:border-zinc-700 relative z-50">
              <div className="relative z-50">
                <div className="h-44 sm:h-60 md:h-44 w-full relative transition duration-500 bg-black/10 group-hover:bg-transparent">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="100vw"
                    className="portfolio-project-image absolute inset-0 object-cover object-center mix-blend-multiply"
                  />
                </div>
                <div className="p-4">
                  <h4 className="text-zinc-100 font-bold tracking-wide mt-4">
                    {project.title}
                  </h4>
                  <p className="mt-8 text-zinc-400 tracking-wide leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <div className="flex flex-row flex-wrap mt-8">
                    {project.stack.map((tech) => {
                      const Icon = stack[tech];
                      if (!Icon) return null;
                      return (
                        <div key={tech}>
                          <span className="text-gray-500 mr-4 inline-block stroke-1">
                            <Icon className="h-5 w-5 stroke-1" />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex flex-row space-x-4 mt-4 items-center px-0.5">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-row space-x-2 items-center text-zinc-500 group-hover:text-cyan-500 text-xs hover:opacity-80"
                    >
                      <BsTerminal className="h-3 w-3 stroke-1.5" />
                      <span>View Source</span>
                    </a>
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-row space-x-2 items-center text-zinc-500 group-hover:text-cyan-500 text-xs hover:opacity-80"
                      >
                        <FiExternalLink className="h-3 w-3 stroke-1.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}