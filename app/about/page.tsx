import Container from "@/components/Container";
import Uses from "@/components/Uses";
import { stack } from "@/constants/stack";
import { siteConfig } from "@/data/site";

export default function AboutPage() {
  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          About me
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
          {siteConfig.description}
        </p>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-4 leading-loose tracking-wide">
          When I&apos;m not working on my day job, I love building open source
          projects, writing blog posts and speaking at events. I&apos;m a strong
          believer in clean code, thoughtful design and shipping fast.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-8 mt-20">
        <h2 className="text-2xl md:text-3xl text-white font-bold">
          My stack
        </h2>
        <div className="flex flex-row flex-wrap gap-4 mt-8">
          {Object.entries(stack).map(([name, Icon]) => (
            <div
              key={name}
              className="flex flex-row items-center space-x-2 bg-zinc-800 border border-zinc-700/60 rounded-xl px-4 py-2"
            >
              <Icon className="h-5 w-5 text-gray-400" />
              <span className="text-zinc-100 text-sm font-medium">{name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-3 gap-10 mt-40">
        <div className="col-span-2">
          <h2 className="text-2xl md:text-3xl text-white font-bold">
            Work Experience
          </h2>
        </div>
        <Uses />
      </div>
    </Container>
  );
}