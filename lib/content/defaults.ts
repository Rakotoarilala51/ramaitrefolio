import { about } from "@/data/about";
import { blogs } from "@/data/blogs";
import { certifications } from "@/data/certifications";
import { contactInfo } from "@/data/contact";
import { contributions } from "@/data/contributions";
import { currently } from "@/data/currently";
import { navItems } from "@/data/navItems";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { socials } from "@/data/socials";
import { techStack } from "@/data/techStack";
import { timeline } from "@/data/timeline";
import { tournaments } from "@/data/tournaments";
import { workExperience } from "@/data/workExperience";
import type { ContentMap } from "./collections";

const { name, avatar, tagline, highlight, description, cvUrl, footerNote } =
  siteConfig;

/** Initial content: seeds the database, and is served when none is configured. */
export const defaults: { [K in keyof ContentMap]: ContentMap[K][] } = {
  site: [{ name, avatar, tagline, highlight, description, cvUrl, footerNote }],
  about: [about],
  contact: [contactInfo],
  projects,
  experience: workExperience,
  contributions,
  certifications,
  tournaments,
  techStack: techStack.map((name) => ({ name })),
  currently,
  timeline,
  blogs,
  navItems,
  socials,
};
