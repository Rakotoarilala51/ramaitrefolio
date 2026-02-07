"use client";

import Image from "next/image";
import { useState } from "react";

export default function LinkPreview({
  url,
  className = "",
  children,
}: {
  url: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [showPreview, setShowPreview] = useState(false);

  const previewSrc = `https://api.microlink.io/?url=${encodeURIComponent(
    url
  )}&screenshot=true&meta=false&embed=screenshot.url&colorScheme=dark&viewport.isMobile=true&viewport.deviceScaleFactor=1&viewport.width=600&viewport.height=375`;

  return (
    <span className="relative inline-block">
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${className} ${
          showPreview ? "text-cyan-500" : ""
        }`}
        onMouseEnter={() => setShowPreview(true)}
        onMouseLeave={() => setShowPreview(false)}
      >
        {children}
      </a>
      {showPreview && (
        <span className="absolute z-[200] top-full mt-2 left-0 rounded-xl overflow-hidden border border-zinc-700 shadow-2xl">
          <Image
            src={previewSrc}
            alt="Preview Link"
            width={200}
            height={125}
            className="object-cover"
            unoptimized
          />
        </span>
      )}
    </span>
  );
}