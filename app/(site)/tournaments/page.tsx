import Container from "@/components/Container";
import { TbTrophy } from "react-icons/tb";
import { getEntries } from "@/lib/content";

export default async function TournamentsPage() {
  const tournaments = await getEntries("tournaments");

  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          Algorithm
          <span className="text-cyan-500">Tournaments</span>
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
          Competitive programming events I&apos;ve taken part in.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 gap-10 mt-20">
        {tournaments.map((tournament) => (
          <div
            key={tournament.id}
            className="relative rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-800/60 to-zinc-900/40 p-6 flex flex-col"
          >
            <div className="flex flex-row items-start justify-between">
              <div className="rounded-xl border border-zinc-700/60 bg-zinc-800 p-3">
                <TbTrophy className="h-6 w-6 text-yellow-500" />
              </div>
              <span className="inline-flex items-center rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-sm font-bold text-yellow-400">
                {tournament.rank}
              </span>
            </div>
            <h2 className="text-lg text-zinc-100 font-bold mt-5">
              {tournament.name}
            </h2>
            <p className="text-cyan-500 text-sm font-medium mt-1">
              {tournament.year}
            </p>
            <p className="text-zinc-400 text-sm leading-loose mt-4 tracking-wide">
              {tournament.description}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}