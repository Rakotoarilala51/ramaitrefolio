import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

export default function Navbar() {
  return (
    <div className="flex flex-row items-center justify-between py-8 max-w-5xl mx-auto relative z-[100] px-8">
      <div className="hidden lg:flex w-full justify-between">
        <DesktopNav />
      </div>
      <div className="flex lg:hidden w-full">
        <MobileNav />
      </div>
    </div>
  );
}