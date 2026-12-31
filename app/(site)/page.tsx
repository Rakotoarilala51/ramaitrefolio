import Container from "@/components/Container";
import PrefetchContent from "@/components/PrefetchContent";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import OpenSourceContributions from "@/components/OpenSourceContributions";
import TechStack from "@/components/TechStack";
import Currently from "@/components/Currently";

export default function Home() {
  return (
    <PrefetchContent keys={[
        "site",
        "experience",
        "projects",
        "contributions",
        "techStack",
        "currently",
      ]}>
      <Container>
        <Hero />
        <Experience />
        <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto px-8 mt-40">
          I&apos;ve been building a lot of things
        </h1>
        <Projects />
        <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto px-8 mt-40">
          Latest contributions to open source
        </h1>
        <OpenSourceContributions />
        <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto px-8 mt-40">
          Technologies I use
        </h1>
        <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 mt-20">
          <div className="col-span-2">
            <TechStack />
          </div>
          <Currently />
        </div>
      </Container>
    </PrefetchContent>
  );
}