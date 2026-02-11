import Container from "@/components/Container";

export default function TeachingPage() {
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Teaching
        </h1>
        <p className="mt-4 max-w-3xl text-slate-700">
          Courses, guest lectures, and teaching resources.
        </p>

        <div className="mt-6 rounded-2xl border p-5">
          <h2 className="font-semibold">Courses</h2>
          <ul className="mt-3 list-disc pl-5 text-slate-700">
            <li>Course name (term/year) — short description</li>
            <li>Course name (term/year) — short description</li>
          </ul>
        </div>
      </section>
    </Container>
  );
}
