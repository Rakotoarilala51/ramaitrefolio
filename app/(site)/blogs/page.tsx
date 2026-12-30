import Container from "@/components/Container";
import AllBlogs from "@/components/AllBlogs";

export default function BlogsPage() {
  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          Blogs
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
          Thoughts, tutorials and random musings about software engineering,
          design and life.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 mt-20">
        <div className="col-span-2">
          <AllBlogs />
        </div>
      </div>
    </Container>
  );
}