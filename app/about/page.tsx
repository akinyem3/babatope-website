import Container from "@/components/Container";

export default function AboutPage() {
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          About
        </h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-700">
          I am a researcher at Michigan State University. My work sits at the
          intersection of smart, digital, and precision technologies in
          agricultural production, with a focus on adoption, acceptance, and
          real-world implementation.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border p-5">
            <h2 className="font-semibold">Research interests</h2>
            <ul className="mt-3 list-disc pl-5 text-slate-700">
              <li>Digital & precision agriculture</li>
              <li>Technology adoption and stakeholder perceptions</li>
              <li>Decision support and analytics in production systems</li>
            </ul>
          </div>
          <div className="rounded-2xl border p-5">
            <h2 className="font-semibold">Collaboration</h2>
            <p className="mt-3 text-slate-700">
              I collaborate with academic, industry, and extension partners on
              research, evaluation, and communication of digital agriculture
              innovations.
            </p>
          </div>
        </div>
      </section>
    </Container>
  );
}
