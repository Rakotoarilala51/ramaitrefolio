import Container from "@/components/Container";
import Timeline from "@/components/Timeline";
import { socialIcons } from "@/components/socialIcons";
import { getEntries, getSingle } from "@/lib/content";
import Image from "next/image";

export default async function AboutPage() {
  const [site, about, socials, timeline] = await Promise.all([
    getSingle("site"),
    getSingle("about"),
    getEntries("socials"),
    getEntries("timeline"),
  ]);

  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 md:mt-20 relative flex flex-col md:flex-row space-y-10 md:space-y-0 md:space-x-10 justify-between">
        <div>
          <h1 className="font-bold text-3xl md:text-5xl md:leading-tight text-zinc-50 max-w-3xl">
            Hey! I&apos;m<span className="text-cyan-500"> {site.name} </span>
            and I&apos;m a {about.role}.
          </h1>
          <p className="whitespace-pre-line text-zinc-400 text-sm md:text-base max-w-2xl mt-8 md:leading-loose tracking-wide">
            {about.intro}
          </p>
        </div>
        <div className="order-first md:order-last">
          <Image
            alt="Avatar"
            width={200}
            height={200}
            className="rounded-2xl"
            src={site.avatar}
          />
          <div className="flex flex-row justify-start md:justify-center space-x-2 mt-2">
            {socials.map((social) => {
              const Icon = socialIcons[social.icon];
              return (
                <a
                  key={social.id}
                  href={social.href}
                  className="text-zinc-500 text-sm relative"
                  target="__blank"
                >
                  <span className="relative z-10 px-2 py-2 inline-block hover:text-cyan-500">
                    <Icon className="h-5 w-5 hover:text-primary transition duration-150" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 mt-10 relative">
        <p className="whitespace-pre-line text-zinc-400 text-sm md:text-base mt-8 md:leading-loose tracking-wide">
          {about.body}
        </p>
        <p className="whitespace-pre-line text-zinc-400 text-sm md:text-base mt-8 md:leading-loose tracking-wide">
          Here&apos;s a timeline of what I&apos;ve been upto
        </p>
        <Timeline timeline={timeline} />
      </div>
    </Container>
  );
}
