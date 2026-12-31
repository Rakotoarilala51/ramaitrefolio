import Container from "@/components/Container";
import PrefetchContent from "@/components/PrefetchContent";
import Tournaments from "@/components/Tournaments";

export default function TournamentsPage() {
  return (
    <PrefetchContent keys={["tournaments"]}>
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

        <Tournaments />
      </Container>
    </PrefetchContent>
  );
}