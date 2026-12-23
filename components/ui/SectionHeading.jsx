export default function SectionHeading({ eyebrow, title, text, align = "center" }) {
  const alignment = align === "start" ? "text-start items-start" : "text-center items-center";

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-light sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {text && (
        <p className="max-w-2xl text-sm leading-7 text-slate-300/90 sm:text-base sm:leading-8">
          {text}
        </p>
      )}
    </div>
  );
}
