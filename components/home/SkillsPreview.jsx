"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { skills } from "@/lib/data/skills";
import { assetPath } from "@/lib/utils/assetPath";

export default function SkillsPreview() {
  const { t, locale, isRtl } = useLanguage();

  return (
    <section aria-labelledby="skills-preview-title" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <Reveal>
        <SectionHeading
          eyebrow={t.home.skills.eyebrow}
          title={<span id="skills-preview-title">{t.home.skills.title}</span>}
          text={t.home.skills.text}
        />
      </Reveal>

      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, index) => (
          <Reveal as="li" key={skill.id} delay={index * 70} className="h-full">
            <article className="group glass-card relative h-full overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10">
              <div
                className="pointer-events-none absolute -top-10 -inset-e-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-30"
                style={{ backgroundColor: skill.accent }}
                aria-hidden="true"
              />
              <div className="relative flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink/70 p-3 transition duration-300 group-hover:scale-110 group-hover:border-accent/40">
                  <Image
                    src={assetPath(skill.icon)}
                    alt={`${skill.name[locale]} logo`}
                    width={40}
                    height={40}
                    unoptimized
                    className="h-9 w-9 object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-extrabold text-white">{skill.name[locale]}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300">{skill.summary[locale]}</p>
                </div>
              </div>

              <div className="relative mt-5">
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>{t.skills.level}</span>
                  <span className="ltr-inline text-accent-light">{skill.level}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10" role="presentation">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-accent to-accent-light transition-[width] duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      <div className="mt-9 flex justify-center">
        <Link
          href="/skills"
          className="group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-6 py-3 text-sm font-bold text-accent-light transition duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-white sm:text-base"
        >
          {t.common.viewAllSkills}
          <span
            className={`inline-block transition-transform duration-300 ${isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"
              }`}
            aria-hidden="true"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
