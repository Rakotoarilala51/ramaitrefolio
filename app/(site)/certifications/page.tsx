import Container from "@/components/Container";
import PrefetchContent from "@/components/PrefetchContent";
import Certifications from "@/components/Certifications";

export default function CertificationsPage() {
  return (
    <PrefetchContent keys={["certifications"]}>
      <Container>
        <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
          <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
            Certifications &amp;
            <span className="text-cyan-500">Credentials</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
            Industry certifications I&apos;ve earned along my coding journey.
          </p>
        </div>

        <Certifications />
      </Container>
    </PrefetchContent>
  );
}