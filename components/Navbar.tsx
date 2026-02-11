import Link from "next/link";

const nav = [
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/teaching", label: "Teaching" },
  { href: "/advising", label: "Advising" },
  { href: "/cv", label: "CV" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-[family-name:var(--font-merriweather)] text-lg tracking-tight">
            Babatope E. Akinyemi
          </span>
          <span className="mt-1 text-xs text-slate-600 group-hover:text-slate-800">
            Digital & Precision Agriculture
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-700 hover:text-slate-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="rounded-xl bg-[#18453B] px-3 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95"
        >
          Work with me
        </Link>
      </div>
    </header>
  );
}
