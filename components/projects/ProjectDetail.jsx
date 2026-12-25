"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { DEFAULT_PROJECT_IMAGE } from "@/lib/data/projects";
import { assetPath } from "@/lib/utils/assetPath";

export default function ProjectDetail({ project }) {
  const { t, locale, isRtl } = useLanguage();
  const imageSrc = assetPath(project.image || DEFAULT_PROJECT_IMAGE);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-2 text-sm font-bold text-accent-light transition hover:text-white"
      >
        <span
          className={`inline-block transition-transform duration-300 ${
            isRtl ? "rotate-180 group-hover:translate-x-1" : "group-hover:-translate-x-1"
          }`}
          aria-hidden="true"
        >
          ←
        </span>
        {t.projects.back}
      </Link>

      <Reveal className="mt-6">
        <article className="glass-card overflow-hidden rounded-3xl">
          <div className="relative aspect-video w-full bg-navy">
            <Image
              src={imageSrc}
              alt={project.title[locale]}
              fill
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
              priority
            />
            <div
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <span className="rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-xs font-bold text-accent-light backdrop-blur">
                {project.category[locale]}
              </span>
              <h1 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
                {project.title[locale]}
              </h1>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.6fr_1fr]">
            <section aria-labelledby="project-about">
              <h2 id="project-about" className="text-lg font-extrabold text-white sm:text-xl">
                {t.projects.aboutProject}
              </h2>
              <p className="mt-3 text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
                {project.description[locale]}
              </p>
            </section>

            <aside aria-labelledby="project-details" className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h2 id="project-details" className="text-base font-extrabold text-white">
                {t.projects.detailsTitle}
              </h2>
              <dl className="mt-4 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <dt className="text-xs font-semibold text-slate-400">{t.projects.year}</dt>
                  <dd className="ltr-inline text-sm font-bold text-white">{project.year}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <dt className="text-xs font-semibold text-slate-400">{t.projects.category}</dt>
                  <dd className="text-sm font-bold text-white">{project.category[locale]}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-slate-400">{t.projects.technologies}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="ltr-inline rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white transition hover:bg-accent-light"
                >
                  {t.projects.visit}
                </a>
              )}
            </aside>
          </div>
        </article>
      </Reveal>
    </div>
  );
}
