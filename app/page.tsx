import Container from "@/components/Container";
import Card from "@/components/Card";
import publications from "@/data/publications.json";
import Link from "next/link";

export default function HomePage() {
  const featured = publications.slice(0, 3);

  return (
    <Container>
      {/* Hero */}
      <section className="py-10 md:py-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-3 py-1 text-xs text-slate-700 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#CDA434]" />
          Research • Teaching • Advising
        </div>

        <h1 className="mt-4 font-[family-name:var(--font-merriweather)] text-3xl leading-tight text-balance md:text-5xl">
          Research at the intersection of{" "}
          <span className="text-[#18453B]">digital</span> and{" "}
          <span className="text-[#18453B]">precision</span> technology in
          agricultural production.
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
          I’m Babatope E. Akinyemi, a researcher at Michigan State University. I
          publish peer-reviewed research and write for industry and extension
          audiences. I also advise organizations on digital agriculture,
          adoption, and technology strategy.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/research"
            className="rounded-xl bg-[#18453B] px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95"
          >
            Explore research
          </Link>
          <Link
            href="/advising"
            className="rounded-xl border border-white/60 bg-white/70 px-4 py-2 text-sm font-medium text-slate-800 backdrop-blur hover:bg-white"
          >
            Advising & consulting
          </Link>
        </div>
      </section>

      {/* Quick links */}
      <section className="pb-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Card
            title="Research"
            description="Peer-reviewed publications, projects, and themes across precision and digital agriculture."
            href="/research"
          />
          <Card
            title="Writing & media"
            description="Industry and extension articles, podcasts, and opinion pieces."
            href="/writing"
          />
          <Card
            title="Contact"
            description="Invite me to consult, speak, collaborate, or review your work."
            href="/contact"
          />
        </div>
      </section>

      {/* Featured pubs */}
      <section className="py-10">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-[family-name:var(--font-merriweather)] text-2xl">
              Featured publications
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Recent peer-reviewed work and scholarly outputs.
            </p>
          </div>
          <Link href="/research" className="text-sm font-medium text-[#18453B]">
            View all →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
            <Card
              key={p.id}
              title={p.title}
              meta={`${p.authors} · ${p.year} · ${p.venue}`}
              description={p.abstract}
              href={p.doiUrl || undefined}
            />
          ))}
        </div>
      </section>
    </Container>
  );
}
