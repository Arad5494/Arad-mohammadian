"use client";

import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { skills } from "@/lib/data/skills";
import { assetPath } from "@/lib/utils/assetPath";

export default function SkillsPage() {
  const { t, locale } = useLanguage();
  const page = t.skills;

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} lead={page.lead} />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skills.map((skill, index) => (
            <Reveal as="li" key={skill.id} delay={index * 70} className="h-full">
              <article className="group glass-card relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 sm:p-6">
                <div
                  className="pointer-events-none absolute -top-12 -inset-e-12 h-36 w-36 rounded-full opacity-0 blur-3xl transition duration-500 group-hover:opacity-30"
                  style={{ backgroundColor: skill.accent }}
                  aria-hidden="true"
                />
                <header className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink/70 p-3.5 transition duration-300 group-hover:scale-110 group-hover:border-accent/40">
                      <Image
                        src={assetPath(skill.icon)}
                        alt={`${skill.name[locale]} logo`}
                        width={44}
                        height={44}
                        unoptimized
                        className="h-10 w-10 object-contain"
                      />
                    </span>
                    <div>
                      <h2 className="text-xl font-extrabold text-white">{skill.name[locale]}</h2>
                      <p className="mt-1 text-xs font-semibold text-slate-400">{t.common.role}</p>
                    </div>
                  </div>
                  <span className="ltr-inline rounded-full bg-accent/15 px-3 py-1 text-sm font-black text-accent-light">
                    {skill.level}%
                  </span>
                </header>

                <p className="relative mt-4 text-sm leading-8 text-slate-300 sm:text-[15px]">
                  {skill.summary[locale]}
                </p>

                <ul className="relative mt-4 flex flex-1 flex-col gap-2.5">
                  {skill.details[locale].map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm leading-7 text-slate-200">
                      <span
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light"
                        aria-hidden="true"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-5">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-400">
                    <span>{page.level}</span>
                    <span className="ltr-inline text-accent-light">{skill.level}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10" role="presentation">
                    <div
                      className="h-full rounded-full bg-linear-to-r from-accent to-accent-light"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12">
          <section aria-labelledby="how-i-work" className="glass-card rounded-3xl p-6 sm:p-8">
            <h2 id="how-i-work" className="text-xl font-extrabold text-white sm:text-2xl">
              {page.toolsTitle}
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {page.tools.map((tool, index) => (
                <li
                  key={tool}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-slate-200 transition duration-300 hover:border-accent/40 hover:bg-accent/10"
                >
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/15 text-xs font-black text-accent-light"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {tool}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </div>
    </>
  );
}
