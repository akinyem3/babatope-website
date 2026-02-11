import Container from "@/components/Container";
import Link from "next/link";
import { getAllPosts } from "@/lib/writing";

export default function WritingIndex() {
  const posts = getAllPosts();
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Writing
        </h1>
        <p className="mt-4 max-w-3xl text-slate-700">
          Industry and extension articles, podcasts, and opinion pieces.
        </p>

        <div className="mt-8 space-y-4">
          {posts.map((p) => (
            <article key={p.slug} className="rounded-2xl border p-5">
              <Link
                href={`/writing/${p.slug}`}
                className="font-[family-name:var(--font-merriweather)] text-lg text-[#18453B]"
              >
                {p.title}
              </Link>
              <p className="mt-1 text-sm text-slate-600">
                {p.date} · {p.readingTime}
              </p>
              {p.summary && (
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {p.summary}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
}
