import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Container from "@/components/Container";

// NOTE: This is a minimal starter that displays the MDX body as plain text.
// Next step (when you're ready): upgrade to a full MDX renderer (next-mdx-remote).
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const fullPath = path.join(process.cwd(), "content", "writing", `${slug}.mdx`);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  return (
    <Container>
      <article className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          {(data.title as string) || slug}
        </h1>
        <p className="mt-2 text-sm text-slate-600">{data.date as string}</p>
        <pre className="mt-8 whitespace-pre-wrap rounded-2xl border bg-slate-50 p-5 text-sm text-slate-800">
          {content}
        </pre>
      </article>
    </Container>
  );
}
