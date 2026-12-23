export default function PageHeader({ eyebrow, title, lead }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        className="pointer-events-none absolute -top-24 inset-s-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl animate-glow"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-12 text-center sm:px-6 sm:py-16 lg:px-8">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent-light sm:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {lead && (
          <p className="max-w-2xl text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}
