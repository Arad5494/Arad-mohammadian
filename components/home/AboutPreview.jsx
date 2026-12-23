"use client";

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";

const FEATURE_ICONS = ["⚡", "◎", "∞"];

export default function AboutPreview() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      aria-labelledby="about-preview-title"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <Reveal className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div
          className="pointer-events-none absolute -top-16 -inset-e-16 h-48 w-48 rounded-full bg-accent/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent-light">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
              {t.home.about.eyebrow}
            </span>
            <h2
              id="about-preview-title"
              className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl"
            >
              {t.home.about.title}
            </h2>
            <p className="mt-4 text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
              {t.home.about.text}
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-bold text-accent-light transition hover:text-white sm:text-base"
            >
              {t.home.about.link}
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

          <ul className="grid gap-3">
            {t.about.values.map((value, index) => (
              <li
                key={value.title}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition duration-300 hover:border-accent/40 hover:bg-accent/10"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent-light"
                  aria-hidden="true"
                >
                  {FEATURE_ICONS[index]}
                </span>
                {value.title}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
