"use client";

import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { profile } from "@/lib/data/profile";

export default function AboutPage() {
  const { t, locale, isRtl } = useLanguage();
  const about = t.about;
  const name = profile.name[locale];

  return (
    <>
      <PageHeader eyebrow={about.eyebrow} title={about.title} lead={about.lead} />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <article className="flex flex-col gap-5">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 90}>
                <p className="text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={280}>
              <blockquote className="relative mt-2 rounded-2xl border-s-4 border-accent bg-accent/10 px-5 py-5 text-base font-bold leading-8 text-white sm:text-lg">
                <span className="absolute -top-3 start-3 text-4xl text-accent-light" aria-hidden="true">
                  ”
                </span>
                {about.quote}
              </blockquote>
            </Reveal>
          </article>

          <aside className="flex flex-col gap-5">
            <Reveal className="glass-card rounded-3xl p-5 sm:p-6">
              <h2 className="text-lg font-extrabold text-white">{about.valuesTitle}</h2>
              <ul className="mt-5 flex flex-col gap-4">
                {about.values.map((value, index) => (
                  <li key={value.title} className="flex gap-3">
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-sm font-black text-accent-light"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-white sm:text-base">{value.title}</h3>
                      <p className="mt-1 text-xs leading-6 text-slate-300 sm:text-sm sm:leading-7">
                        {value.text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={120} className="glass-card rounded-3xl p-5 sm:p-6">
              <p className="text-sm font-semibold text-slate-400">{t.common.role}</p>
              <p className="mt-1 text-xl font-extrabold text-white">{name}</p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/projects"
                  className="inline-flex flex-1 items-center justify-center rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white transition hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
                >
                  {t.common.viewProjects}
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex flex-1 items-center justify-center rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-white transition hover:border-accent/50 hover:bg-accent/10"
                >
                  {t.common.contactMe}
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>

        <Reveal className="mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-royal via-navy to-violet-deep p-6 text-center sm:p-10">
          <h2 className="text-xl font-extrabold text-white sm:text-2xl">{about.ctaTitle}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            {about.ctaText}
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-accent-light sm:text-base"
            >
              {t.common.viewAllProjects}
              <span
                className={`inline-block transition-transform duration-300 ${
                  isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"
                }`}
                aria-hidden="true"
              >
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 sm:text-base"
            >
              {t.common.contactMe}
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
