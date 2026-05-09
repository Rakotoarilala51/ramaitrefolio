import Container from "@/components/Container";
import Timeline, { type TimelineItem } from "@/components/Timeline";
import { MY_NAME } from "@/constants/me";
import Image from "next/image";
import { AiOutlineTwitter, AiOutlineLinkedin, AiOutlineGithub } from "react-icons/ai";

const socials = [
  { icon: AiOutlineTwitter, href: "https://twitter.com/mannupaaji" },
  { icon: AiOutlineLinkedin, href: "https://www.linkedin.com/in/manuarora28/" },
  { icon: AiOutlineGithub, href: "https://github.com/Rakotoarilala51" },
];

const timeline: TimelineItem[] = [
  {
    year: 2023,
    items: [
      "Building a new startup, this time it's going to be a big one",
      "Started writing blogs as a daily habit. Won the nobel prize for literature",
      "My brother went on to pursue a career in music, he's now a famous singer",
    ],
  },
  {
    year: 2022,
    items: [
      "Bought a new M2 chip macbook pro wow this is crazy!",
      "Broke the chip as soon as I got it, had to buy a new one",
      "Bought a new M2 chip macbook pro and started living on the streets.",
    ],
  },
  {
    year: 2021,
    items: [
      "Won the interstate merathon, died 4 times on the way.",
      "Built a side project to help the people of my country win the war against covid",
      "Started a podcast with my brother, we talk about the latest tech news",
    ],
  },
  {
    year: 2020,
    items: [
      "Back at it again, this time joined facebook as a software engineer",
      "Went on to jump right in the metaverse, and joined Oculus as a software engineer",
      "Champion of international tetris competition held between me and my brother",
    ],
  },
  {
    year: 2019,
    items: [
      "Mid life crisis and decided to change career",
      "Went on to do a Masters in Data Science",
      "Ended up owning a farm and a small business",
    ],
  },
  {
    year: 2018,
    items: [
      "Graduate with a Bachelor of Mathematics",
      "Graduate with a Bachelor of Computer Science",
      "Graduate with a Bachelor of Statistics",
    ],
  },
];

export default function AboutPage() {
  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 md:mt-20 relative flex flex-col md:flex-row space-y-10 md:space-y-0 md:space-x-10 justify-between">
        <div>
          <h1 className="font-bold text-3xl md:text-5xl md:leading-tight text-zinc-50 max-w-3xl">
            Hey! I&apos;m<span className="text-cyan-500"> {MY_NAME} </span>
            and I&apos;m a full stack soap engineer.
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 md:leading-loose tracking-wide">
            I&apos;ve been obsessed with technology ever since I was a kid. When I
            wasn&apos;t taking apart my family&apos;s computer (sorry, mom), I was
            teaching myself how to code. Fast forward a few years, and now I&apos;m
            a full-fledged code ninja with an insatiable thirst for creating
            beautiful websites and functional applications.
          </p>
        </div>
        <div className="order-first md:order-last">
          <Image
            alt="Avatar"
            width={200}
            height={200}
            className="rounded-2xl"
            src="/images/avatar.jpg"
          />
          <div className="flex flex-row justify-start md:justify-center space-x-2 mt-2">
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                className="text-zinc-500 text-sm relative"
                target="__blank"
              >
                <span className="relative z-10 px-2 py-2 inline-block hover:text-cyan-500">
                  <social.icon className="h-5 w-5 hover:text-primary transition duration-150" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 mt-10 relative">
        <p className="text-zinc-400 text-sm md:text-base mt-8 md:leading-loose tracking-wide">
          When I&apos;m not busy slaying bugs and writing code, I&apos;m usually
          busy indulging in my two favorite hobbies: hot sauce and dad jokes. I
          firmly believe that a good laugh and a dash of hot sauce can fix just
          about anything, including bugs in my code (okay, maybe not that last
          part).
        </p>
        <p className="text-zinc-400 text-sm md:text-base mt-8 md:leading-loose tracking-wide">
          Here&apos;s a timeline of what I&apos;ve been upto
        </p>
        <Timeline timeline={timeline} />
      </div>
    </Container>
  );
}
