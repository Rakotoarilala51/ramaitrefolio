import Link from "next/link";
import { AiOutlineFork, AiOutlineStar } from "react-icons/ai";
import { repositories } from "@/data/repositories";

export default function LatestRepos() {
  return (
    <div className="max-w-5xl mx-auto px-8 relative mb-20 overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-20 mx-auto">
        {repositories.map((repo) => (
          <a
            key={repo.name}
            href={repo.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-2xl border border-zinc-800 shadow-sm p-4 bg-gradient-to-b from-zinc-800 to-zinc-900 flex flex-col justify-between h-full"
          >
            <div className="relative z-50 flex flex-col justify-between h-full">
              <div>
                <h2 className="text-base text-zinc-100 font-bold">
                  {repo.name}
                </h2>
                <p className="text-zinc-400 font-normal text-sm leading-loose mt-4 tracking-wide">
                  {repo.description}
                </p>
              </div>
              <div className="mt-4 flex flex-row space-x-4 items-center text-zinc-500 group-hover:text-cyan-500">
                <div className="font-normal text-sm flex flex-row space-x-1 items-center">
                  <AiOutlineFork className="h-4 w-4 stroke-1" />
                  <span className="group-hover:text-cyan-500">{repo.forks}</span>
                </div>
                <div className="font-normal text-sm flex flex-row space-x-1 items-center">
                  <AiOutlineStar className="h-4 w-4 stroke-1" />
                  <span>{repo.stars}</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
      <div className="relative">
        <div className="absolute h-56 max-w-5xl mx-auto w-full bottom-0 bg-zinc-900 z-[60] [mask-image:linear-gradient(to_bottom,transparent,white_10rem,white)] transition duration-500 flex items-center justify-center" />
        <div className="flex justify-center relative z-[70]">
          <Link
            href="/contributions"
            className="text-zinc-200 border border-zinc-600 bg-zinc-900 px-8 py-2 rounded-lg hover:border-zinc-700 hover:bg-zinc-800/[0.8] transition duration-200"
          >
            Show More
          </Link>
        </div>
      </div>
    </div>
  );
}