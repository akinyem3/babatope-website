"use client";

import { useMemo, useState } from "react";
import Container from "@/components/Container";
import MediaPlaceholder from "@/components/MediaPlaceholder";
import publications from "@/data/publications.json";
import industryArticles from "@/data/industry-articles.json";

type Publication = {
  id: string;
  year: number;
  title: string;
  authors: string;
  venue: string;
  url?: string | null;
  type?: string; // e.g., "journal-article", "book-chapter"
};

type IndustryArticle = {
  id: string;
  year: number;
  date?: string;
  title: string;
  authors: string;
  publisher?: string;
  url: string;
};

function niceType(t?: string) {
  if (!t) return "Unknown";
  if (t === "journal-article") return "Journal article";
  if (t === "book-chapter") return "Book chapter";
  return t;
}

export default function ResearchPage() {
  const pubs = publications as Publication[];
  const articles = industryArticles as IndustryArticle[];

  const pubsSorted = useMemo(
    () => [...pubs].sort((a, b) => b.year - a.year),
    [pubs]
  );

  const years = useMemo(() => {
    const ys = Array.from(new Set(pubsSorted.map((p) => p.year))).sort((a, b) => b - a);
    return ys;
  }, [pubsSorted]);

  const types = useMemo(() => {
    const ts = Array.from(new Set(pubsSorted.map((p) => p.type || "unknown")));
    // show common first
    return ts.sort((a, b) => a.localeCompare(b));
  }, [pubsSorted]);

  const [q, setQ] = useState("");
  const [year, setYear] = useState<string>("all");
  const [type, setType] = useState<string>("all");

  const filteredPubs = useMemo(() => {
    const query = q.trim().toLowerCase();

    return pubsSorted.filter((p) => {
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.authors.toLowerCase().includes(query) ||
        p.venue.toLowerCase().includes(query);

      const matchesYear = year === "all" ? true : String(p.year) === year;
      const matchesType = type === "all" ? true : (p.type || "unknown") === type;

      return matchesQuery && matchesYear && matchesType;
    });
  }, [pubsSorted, q, year, type]);

  const articlesSorted = useMemo(() => {
    return [...articles].sort((a, b) => {
      const da = a.date ? new Date(a.date).getTime() : 0;
      const db = b.date ? new Date(b.date).getTime() : 0;
      return db - da;
    });
  }, [articles]);

  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Research
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
          Peer-reviewed publications and extension / industry writing. Use the
          search and filters to find items quickly.
        </p>

        {/* Placeholder for future figure/chart */}
        <div className="mt-8">
          <MediaPlaceholder
            title="Research figure / chart"
            subtitle="Add a chart (e.g., publications by year, topics, or project outcomes) or a figure from your work later."
            heightClass="h-44 md:h-56"
          />
        </div>

        {/* Filters */}
        <div className="mt-10 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur">
          <div className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6">
              <label className="text-sm font-medium text-slate-800">Search</label>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search title, authors, or journal..."
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm"
              />
            </div>

            <div className="md:col-span-3">
              <label className="text-sm font-medium text-slate-800">Year</label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="text-sm font-medium text-slate-800">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-1 w-full rounded-xl border bg-white px-3 py-2 text-sm"
              >
                <option value="all">All</option>
                {types.map((t) => (
                  <option key={t} value={t}>
                    {niceType(t)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-600">
            <p>
              Showing <span className="font-medium text-slate-900">{filteredPubs.length}</span>{" "}
              of <span className="font-medium text-slate-900">{pubsSorted.length}</span>{" "}
              publications
            </p>

            <button
              onClick={() => {
                setQ("");
                setYear("all");
                setType("all");
              }}
              className="rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Publications list */}
        <div className="mt-6 space-y-4">
          {filteredPubs.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:shadow"
            >
              <h3 className="font-[family-name:var(--font-merriweather)] text-lg leading-snug">
                {p.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {p.authors} · {p.year} · {p.venue}
                {p.type ? ` · ${niceType(p.type)}` : ""}
              </p>

              {p.url ? (
                <a
                  className="mt-3 inline-block text-sm font-medium text-[#18453B] underline"
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View publication
                </a>
              ) : (
                <p className="mt-3 text-sm text-slate-500">Link not available</p>
              )}
            </article>
          ))}
        </div>

        {/* Industry/extension */}
        <div className="mt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-[family-name:var(--font-merriweather)] text-2xl">
              Extension & industry writing
            </h2>
            <p className="text-sm text-slate-500">{articlesSorted.length} items</p>
          </div>

          <div className="mt-4 space-y-4">
            {articlesSorted.map((a) => (
              <article
                key={a.id}
                className="rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:shadow"
              >
                <h3 className="font-[family-name:var(--font-merriweather)] text-lg leading-snug">
                  {a.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {a.authors}
                  {a.publisher ? ` · ${a.publisher}` : ""}
                  {a.date ? ` · ${a.date}` : ""}
                </p>

                <a
                  className="mt-3 inline-block text-sm font-medium text-[#18453B] underline"
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read article
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Container>
  );
}
