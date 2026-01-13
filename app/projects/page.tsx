import Container from "@/components/Container";
import Projects from "@/components/Projects";
import AllBlogs from "@/components/AllBlogs";

export default function ProjectsPage() {
  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          I&apos;ve been building a lot of things
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
          A curated list of projects I&apos;ve built in my free time — some for
          fun, some for learning and a couple that pay rent.
        </p>
      </div>
      <Projects />

      <h1 className="text-2xl md:text-3xl text-white font-bold max-w-5xl mx-auto px-8 mt-40">
        Blogs
      </h1>
      <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 mt-20">
        <div className="col-span-2">
          <AllBlogs />
        </div>
      </div>
    </Container>
  );
}