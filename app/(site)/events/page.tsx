import Container from "@/components/Container";

export default function EventsPage() {
  return (
    <Container>
      <div className="max-w-5xl mx-auto px-8 mt-10 md:mt-20">
        <h1 className="font-bold text-3xl md:text-5xl leading-tight text-zinc-50 max-w-3xl">
          Events
        </h1>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mt-8 leading-loose tracking-wide">
          Talks, meetups and conferences where I&apos;m speaking or attending.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-8 mt-20">
        <div className="flex flex-col items-center justify-center py-20 bg-zinc-800 border border-zinc-700/60 rounded-2xl">
          <h2 className="text-xl md:text-2xl text-zinc-100 font-bold">
            No events yet
          </h2>
          <p className="text-zinc-400 text-sm mt-3 max-w-md text-center">
            Check back soon. I&apos;m always cooking up something new.
          </p>
        </div>
      </div>
    </Container>
  );
}