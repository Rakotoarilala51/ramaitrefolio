import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import type { NavItem } from "@/data/navItems";
import { getEntries, getSingle } from "@/lib/content";
import type { SiteContent } from "@/lib/content/collections";

export type NavProps = {
  site: SiteContent;
  navItems: (NavItem & { id: string })[];
};

export default async function Navbar() {
  const [site, navItems] = await Promise.all([
    getSingle("site"),
    getEntries("navItems"),
  ]);

  return (
    <div className="flex flex-row items-center justify-between py-8 max-w-5xl mx-auto relative z-[100] px-8">
      <div className="hidden lg:flex w-full justify-between">
        <DesktopNav site={site} navItems={navItems} />
      </div>
      <div className="flex lg:hidden w-full">
        <MobileNav site={site} navItems={navItems} />
      </div>
    </div>
  );
}