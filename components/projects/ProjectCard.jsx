"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { DEFAULT_PROJECT_IMAGE } from "@/lib/data/projects";
import { assetPath } from "@/lib/utils/assetPath";

export default function ProjectCard({ project }) {
  const { t, locale, isRtl } = useLanguage();
  const imageSrc = assetPath(project.image || DEFAULT_PROJECT_IMAGE);

  return (
    <article className="group glass-card relative flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-2xl hover:shadow-accent/10">
      <Link
        href={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-none"
        aria-label={`${t.projects.viewProject}: ${project.title[locale]}`}
      >
        <div className="relative aspect-16/10 overflow-hidden bg-navy">
          <Image
            src={imageSrc}
            alt={project.title[locale]}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent"
            aria-hidden="true"
          />
          <span className="absolute inset-s-4 top-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1 text-xs font-bold text-accent-light backdrop-blur">
            {project.category[locale]}
          </span>
          <span className="ltr-inline absolute inset-e-4 top-4 rounded-full border border-white/10 bg-ink/60 px-3 py-1 text-xs font-semibold text-slate-200 backdrop-blur">
            {project.year}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-extrabold leading-8 text-white transition-colors duration-300 group-hover:text-accent-light">
            {project.title[locale]}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-7 text-slate-300">
            {project.summary[locale]}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.projects.technologies}>
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="ltr-inline rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300"
              >
                {tag}
              </li>
            ))}
          </ul>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-accent-light">
            {t.projects.viewProject}
            <span
              className={`inline-block transition-transform duration-300 ${
                isRtl ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"
              }`}
              aria-hidden="true"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
