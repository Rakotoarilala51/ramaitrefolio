import Container from "@/components/Container";
import { TbCertificate, TbExternalLink } from "react-icons/tb";
import { getEntries } from "@/lib/content";

export default async function CertificationsPage() {
  const certifications = await getEntries("certifications");

  return (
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

      <div className="max-w-5xl mx-auto px-8 grid grid-cols-1 sm:grid-cols-2 gap-10 mt-20">
        {certifications.map((cert) => (
          <div
            key={cert.id}
            className="relative rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-800/60 to-zinc-900/40 p-6 flex flex-col"
          >
            <div className="flex flex-row items-start justify-between">
              <div className="rounded-xl border border-zinc-700/60 bg-zinc-800 p-3">
                <TbCertificate className="h-6 w-6 text-cyan-500" />
              </div>
              {cert.href ? (
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-cyan-500 transition duration-150"
                >
                  View certificate
                  <TbExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
            <h2 className="text-lg text-zinc-100 font-bold mt-5">
              {cert.title}
            </h2>
            <p className="text-cyan-500 text-sm font-medium mt-1">
              {cert.issuer}
            </p>
            <p className="text-zinc-400 text-sm leading-loose mt-4 tracking-wide">
              {cert.description}
            </p>
          </div>
        ))}
      </div>
    </Container>
  );
}