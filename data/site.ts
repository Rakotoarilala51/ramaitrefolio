export type BuildingLink = {
  label: string;
  url: string;
};

export type SiteConfig = {
  name: string;
  avatar: string;
  tagline: string;
  highlight: string;
  description: string;
  buildingIntro: string;
  buildingLinks: BuildingLink[];
  buildingOutro: string;
  cvUrl: string;
  footerNote: string;
};

export const siteConfig: SiteConfig = {
  name: "Aina",
  avatar: "/images/avatar.jpg",
  tagline: "I'm a software engineer that rarely",
  highlight: "writes code.",
  description:
    "Meet Aina Rakotoarilala, the self-proclaimed code wizard who can turn caffeine into beautiful websites. His passion for building clean and functional designs is only rivaled by his passion for finding the perfect GIF to express his excitement.",
  buildingIntro: "Building",
  buildingLinks: [
    { label: "Algochurn", url: "https://algochurn.com" },
    { label: "Aceternity", url: "https://aceternity.com" },
  ],
  buildingOutro: "when I'm not working on my day job.",
  cvUrl: "/cv/aina rakotoarilala.pdf",
  footerNote: "Devpro Portfolio Template. All rights reserved.",
};