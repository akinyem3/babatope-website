"use client";

import { useMemo, useState } from "react";
import Container from "@/components/Container";
import Card from "@/components/Card";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import publications from "@/data/publications.json";
import Link from "next/link";

type Publication = {
  id: string;
  year: number;
  title: string;
  authors: string;
  venue: string;
  url?: string | null;
  type?: string;
};

export default function HomePage() {
  const pubs = publications as Publication[];

  // "Selected" = top 3 newest items (you can later curate with a flag)
  const newestFirst = useMemo(
    () => [...pubs].sort((a, b) => b.year - a.year),
    [pubs]
  );

  const selected = newestFirst.slice(0, 3);

  const [showAll, setShowAll] = useState(false);
  const listToShow = showAll ? newestFirst : selected;

  return (
    <Container>
      {/* Hero */}
      <section className="py-10 md:py-14">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-3 py-1 text-xs text-slate-700 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#CDA434]" />
          Research • Teaching • Advising
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <h1 className="font-[family-name:var(--font-merriweather)] text-3xl leading-tight text-balance md:text-5xl">
              Research at the intersection of{" "}
              <span className="text-[#18453B]">digital</span> and{" "}
              <span className="text-[#18453B]">precision</span> technology in
              agricultural production.
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700">
              I’m Babatope E. Akinyemi, a researcher at Michigan State University.
              I publish peer-reviewed research and write for industry and extension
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
          </div>

          {/* Placeholder for photo/chart */}
          <div className="md:col-span-5">
            <MediaPlaceholder
              title="Featured image / chart"
              subtitle="Add a professional headshot, a project figure, or a summary chart of your research later."
              heightClass="h-56 md:h-72"
            />
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="pb-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Card
            title="Research"
            description="Peer-reviewed publications and extension/industry writing."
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

      {/* Publications with toggle */}
      <section className="py-10">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-[family-name:var(--font-merriweather)] text-2xl">
              Publications
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {showAll ? "All peer-reviewed publications." : "Selected (recent) publications."}
            </p>
          </div>

          <div className="inline-flex overflow-hidden rounded-xl border bg-white/70 backdrop-blur">
            <button
              onClick={() => setShowAll(false)}
              className={`px-3 py-2 text-sm font-medium ${
                !showAll ? "bg-[#18453B] text-white" : "text-slate-700 hover:bg-white"
              }`}
            >
              Selected
            </button>
            <button
              onClick={() => setShowAll(true)}
              className={`px-3 py-2 text-sm font-medium ${
                showAll ? "bg-[#18453B] text-white" : "text-slate-700 hover:bg-white"
              }`}
            >
              All
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {listToShow.slice(0, 6).map((p) => (
            <Card
              key={p.id}
              title={p.title}
              meta={`${p.authors} · ${p.year} · ${p.venue}`}
              href={p.url || undefined}
            />
          ))}
        </div>

        <div className="mt-6">
          <Link href="/research" className="text-sm font-medium text-[#18453B] underline">
            View full research page →
          </Link>
        </div>
      </section>
    </Container>
  );
}
