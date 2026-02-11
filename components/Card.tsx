import Link from "next/link";

export default function Card({
  title,
  description,
  href,
  meta,
}: {
  title: string;
  description?: string;
  href?: string;
  meta?: string;
}) {
  const inner = (
    <div className="group rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md">
      <h3 className="font-[family-name:var(--font-merriweather)] text-lg leading-snug">
        {title}
      </h3>
      {meta && <p className="mt-1 text-xs text-slate-500">{meta}</p>}
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          {description}
        </p>
      )}
      {href && (
        <p className="mt-4 text-sm font-medium text-[#18453B] underline decoration-[#18453B]/40 underline-offset-4 opacity-0 transition group-hover:opacity-100">
          Open →
        </p>
      )}
    </div>
  );

  return href ? (
    <Link href={href} className="block">
      {inner}
    </Link>
  ) : (
    inner
  );
}
