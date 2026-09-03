import Logo from "@/components/Logo";
import CustomLink from "./CustomLink";
import { navItems } from "@/data/navItems";
import { siteConfig } from "@/data/site";

export default function DesktopNav() {
  return (
    <>
      <div className="flex flex-row space-x-8 items-center antialiased border px-4 py-2 rounded-2xl border-zinc-700/60 bg-zinc-800">
        <Logo />
        {navItems.map((item) => (
          <CustomLink key={item.href} href={item.href}>
            {item.label}
          </CustomLink>
        ))}
      </div>
      <a
        href={siteConfig.cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-white inline-flex items-center justify-center rounded-[10px] bg-gradient-to-b from-[#464d55] to-[#25292e] text-sm px-4 py-2 transition duration-150 shadow-[0_10px_20px_rgba(0,_0,_0,_.1),0_3px_6px_rgba(0,_0,_0,_.05)] hover:shadow-[rgba(0,_1,_0,_.2)_0_2px_8px] active:outline-none hover:opacity-80"
      >
        Download CV
      </a>
    </>
  );
}