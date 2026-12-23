"use client";

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function CtaSection({ href, eyebrow, title, text, buttonLabel, variant = "accent" }) {
  const { isRtl } = useLanguage();

  const buttonClass =
    variant === "accent"
      ? "bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-light hover:shadow-xl hover:shadow-accent/35"
      : "border border-white/20 bg-white/5 text-white hover:border-accent/60 hover:bg-accent/15 hover:text-accent-light";

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
      <Reveal className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div
          className="pointer-events-none absolute -bottom-20 -inset-s-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 -inset-e-10 h-56 w-56 rounded-full bg-royal/70 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wide text-accent-light sm:text-sm">
              {eyebrow}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">{text}</p>
          </div>
          <Link
            href={href}
            className={`group inline-flex shrink-0 items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold transition duration-300 hover:-translate-y-0.5 sm:text-base ${buttonClass}`}
          >
            {buttonLabel}
            <span
              className={`inline-block transition-transform duration-300 ${
                isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"
              }`}
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
