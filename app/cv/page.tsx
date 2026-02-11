import Container from "@/components/Container";
import Link from "next/link";

export default function CVPage() {
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Curriculum Vitae
        </h1>
        <p className="mt-4 max-w-3xl text-slate-700">
          Download the latest CV as a PDF.
        </p>

        <Link
          href="/cv/Babatope_E_Akinyemi_CV.pdf"
          className="mt-6 inline-block rounded-xl bg-[#18453B] px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          Download CV (PDF)
        </Link>
      </section>
    </Container>
  );
}
