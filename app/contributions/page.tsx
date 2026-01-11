import Container from "@/components/Container";
import { AiOutlineFork, AiOutlineStar } from "react-icons/ai";
import { repositories } from "@/data/repositories";

export default function ContributionsPage() {
  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          Contributions to open source
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
          A collection of repositories I maintain and contribute to on GitHub.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">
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
                    <span className="group-hover:text-cyan-500">
                      {repo.forks}
                    </span>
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
      </div>
    </Container>
  );
}