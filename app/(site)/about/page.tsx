import About from "@/components/About";
import Container from "@/components/Container";
import PrefetchContent from "@/components/PrefetchContent";

export default function AboutPage() {
  return (
    <PrefetchContent keys={["site", "about", "socials", "timeline"]}>
      <Container>
        <About />
      </Container>
    </PrefetchContent>
  );
}
