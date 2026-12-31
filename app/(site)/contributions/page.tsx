import Container from "@/components/Container";
import PrefetchContent from "@/components/PrefetchContent";
import OpenSourceContributions from "@/components/OpenSourceContributions";

export default function ContributionsPage() {
  return (
    <PrefetchContent keys={["contributions"]}>
      <Container>
        <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20 relative">
          <h1 className="font-bold text-3xl md:text-5xl md:leading-tight text-zinc-50 max-w-3xl">
            Committing Code and Crimes Against
            <span className="text-cyan-500">Open Source World</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 md:leading-loose tracking-wide">
            Contributions I&apos;ve made to third-party open source projects —
            from pull requests to merged features in community-maintained
            repositories.
          </p>
        </div>
        <OpenSourceContributions />
        <div className="flex justify-center relative z-[70]">
          <a
            href="https://github.com/Rakotoarilala51"
            target="__blank"
            className="text-zinc-200 border border-zinc-600 bg-zinc-900 px-8 py-2 rounded-lg hover:border-zinc-700 hover:bg-zinc-800/[0.8] transition duration-200"
          >
            View all on GitHub
          </a>
        </div>
      </Container>
    </PrefetchContent>
  );
}