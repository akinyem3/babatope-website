export default function MediaPlaceholder({
  title = "Media placeholder",
  subtitle = "Add an image, chart, or figure here later.",
  heightClass = "h-48",
}: {
  title?: string;
  subtitle?: string;
  heightClass?: string; // e.g., "h-40", "h-64"
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/60 bg-white/70 shadow-sm backdrop-blur ${heightClass}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#18453B]/10 via-transparent to-[#CDA434]/10" />
      <div className="relative flex h-full flex-col justify-center px-6">
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="mt-1 max-w-md text-sm text-slate-600">{subtitle}</p>
        <div className="mt-4 inline-flex w-fit items-center rounded-full border bg-white/80 px-3 py-1 text-xs text-slate-600">
          16:9 • PNG/JPG/SVG • Chart/Image
        </div>
      </div>
    </div>
  );
}
