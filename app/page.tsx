import Container from "@/components/Container";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import OpenSourceContributions from "@/components/OpenSourceContributions";
import AllBlogs from "@/components/AllBlogs";
import Uses from "@/components/Uses";

export default function Home() {
  return (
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
      <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 mt-40">
        <div className="col-span-2">
          <AllBlogs />
        </div>
        <Uses />
      </div>
    </Container>
  );
}