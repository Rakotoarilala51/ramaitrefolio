import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import { getSingle } from "@/lib/content";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contact = await getSingle("contact");

  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <Contact contact={contact} />
    </>
  );
}
