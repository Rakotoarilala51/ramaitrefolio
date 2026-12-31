import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import PrefetchContent from "@/components/PrefetchContent";

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PrefetchContent keys={["site", "navItems", "socials", "contact"]}>
      <Navbar />
      {children}
      <Footer year={new Date().getFullYear()} />
      <Contact />
    </PrefetchContent>
  );
}
