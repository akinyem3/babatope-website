import Container from "@/components/Container";
import publications from "@/data/publications.json";

export default function ResearchPage() {
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Research
        </h1>
        <p className="mt-4 max-w-3xl text-slate-700">
          Selected publications and scholarly outputs.
        </p>

        <div className="mt-8 space-y-4">
          {publications.map((p) => (
            <article key={p.id} className="rounded-2xl border p-5">
              <h2 className="font-[family-name:var(--font-merriweather)] text-lg">
                {p.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {p.authors} · {p.year} · {p.venue}
              </p>
              {p.abstract && (
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {p.abstract}
                </p>
              )}
              {p.doiUrl && (
                <a
                  className="mt-3 inline-block text-sm text-[#18453B]"
                  href={p.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  View publication →
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
