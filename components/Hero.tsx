"use client";

import { useSingle } from "@/hooks/useContent";

export default function Hero() {
  const { data: siteConfig } = useSingle("site");
  if (!siteConfig) return null;

  return (
    <div className="portfolio-hero max-w-5xl mx-auto mt-10 md:mt-20 px-8">
      <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
        {siteConfig.tagline} <span className="text-cyan-500">{siteConfig.highlight}</span>
      </h1>
      <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
        {siteConfig.description}
      </p>
      <div className="mt-8 text-zinc-400 text-sm md:text-base max-w-2xl leading-loose tracking-wide">
      { /* {siteConfig.buildingIntro}{" "}
        {siteConfig.buildingLinks.map((link, index) => (
          <span key={link.url}>
            <LinkPreview
              url={link.url}
              className="text-zinc-200 font-bold hover:text-cyan-500 transition duration-150 outline-none"
            >
              {link.label}
            </LinkPreview>
            {index < siteConfig.buildingLinks.length - 1 ? " and " : ""}
          </span>
        ))}{" "}
        {siteConfig.buildingOutro}*/}
      </div>
    </div>
  );
}