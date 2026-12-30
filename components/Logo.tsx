import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/lib/content/collections";

export default function Logo({
  site,
  className = "",
}: {
  site: Pick<SiteContent, "name" | "avatar">;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={`font-bold text-sm flex items-center justify-center text-white space-x-2 ${className}`}
    >
      <Image
        src={site.avatar}
        alt="Avatar"
        width={30}
        height={30}
        className="transition duration-500 blur-0 scale-100 rounded-full"
      />
      <span className="font-bold">{site.name}</span>
    </Link>
  );
}