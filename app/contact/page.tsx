import Container from "@/components/Container";

export default function ContactPage() {
  return (
    <Container>
      <section className="py-10">
        <h1 className="font-[family-name:var(--font-merriweather)] text-3xl">
          Contact
        </h1>
        <p className="mt-4 max-w-3xl text-slate-700">
          For collaboration, consulting, speaking, or media inquiries, use the
          form below.
        </p>

        <form
          className="mt-8 max-w-xl space-y-4 rounded-2xl border p-5"
          action="https://formspree.io/f/yourFormId"
          method="POST"
        >
          <div>
            <label className="text-sm font-medium">Name</label>
            <input
              name="name"
              required
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea
              name="message"
              required
              rows={6}
              className="mt-1 w-full rounded-xl border px-3 py-2"
            />
          </div>
          <button className="rounded-xl bg-[#18453B] px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            Send
          </button>
          <p className="text-xs text-slate-500">
            Replace the Formspree URL with your own form endpoint (Formspree is
            the easiest start).
          </p>
        </form>

        <div className="mt-6 text-sm text-slate-700">
          <p className="font-medium">Email</p>

          {/* Insert the mailto link right here */}
          <a
            className="text-[#18453B] underline"
            href="mailto:akinyemitop@gmail.com"
          >
            akinyemitop@gmail.com
          </a>
        </div>
      </section>
    </Container>
  );
}
