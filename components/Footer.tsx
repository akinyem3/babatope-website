export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-slate-600">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Babatope E. Akinyemi</p>
          <p>
            Digital & Precision Agriculture ·{" "}
            <span className="text-slate-500">Built with Next.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
