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
    year: 2026,
    items: [
      "Master 1 in Computer Science — ENI (2023 - present)",
      "Specializing in advanced software engineering and algorithms",
      "Competing in algorithmic tournaments and contributing to open source",
    ],
  },
  {
    year: 2025,
    items: [
      "Bachelor's Degree in Computer Science — ENI",
      "Focused on programming, data structures and databases",
      "Built web apps, ML models and CLI tools along the way",
    ],
  },
  {
    year: 2023,
    items: [
      "Bachelor's Degree in Finance, Accounting and Audit — CENTMAD (2020-2023)",
      "Built a solid foundation in accounting, finance and auditing",
      "Developed strong analytical and problem-solving skills",
    ],
  },
  {
    year: 2021,
    items: [
      "Baccalauréat (Series C) — Scientific track diploma",
      "Graduated with a scientific track baccalaureate",
      "Opened the door to a career in technology",
    ],
  },
  {
    year: 2020,
    items: [
      "Bachelor's Degree in Applied Languages and Civilization — Faculty of Letters and Human Sciences (2017-2020)",
      "Completed a three-year programme in applied languages and culture",
      "Sharpened communication and writing skills",
    ],
  },
  {
    year: 2016,
    items: [
      "Baccalauréat (Series A2) — Literature track diploma",
      "First high school diploma in the literature track",
      "Laid the foundations of a lifelong curiosity for learning",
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
