import Container from "@/components/Container";
import Link from "next/link";

export default function AdvisingPage() {
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Advising & consulting
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
          I advise organizations on digital and precision agriculture strategy,
          adoption, and evidence-based evaluation.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border p-5">
            <h2 className="font-semibold">Topics</h2>
            <ul className="mt-3 list-disc pl-5 text-slate-700">
              <li>Technology adoption and user research</li>
              <li>Evaluation design (surveys, experiments, mixed methods)</li>
              <li>Go-to-market insights for ag technologies</li>
              <li>Evidence synthesis and literature reviews</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-5">
            <h2 className="font-semibold">Engagements</h2>
            <ul className="mt-3 list-disc pl-5 text-slate-700">
              <li>Hourly advising</li>
              <li>Project-based consulting</li>
              <li>Workshops and speaking</li>
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-block rounded-xl bg-[#18453B] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Request a consult
            </Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
