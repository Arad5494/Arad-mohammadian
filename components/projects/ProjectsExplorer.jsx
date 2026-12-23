"use client";

import { useRouter, useSearchParams } from "next/navigation";
import ProjectCard from "@/components/projects/ProjectCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { projects } from "@/lib/data/projects";

export const PROJECTS_PER_PAGE = 6;

export function getTotalPages(count = projects.length) {
  return Math.max(1, Math.ceil(count / PROJECTS_PER_PAGE));
}

export default function ProjectsExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useLanguage();

  const totalPages = getTotalPages();
  const rawPage = Number(searchParams.get("page") ?? "1");
  const requestedPage = Number.isFinite(rawPage) ? Math.floor(rawPage) : 1;
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = projects.slice(startIndex, startIndex + PROJECTS_PER_PAGE);

  // Conditional: only render the grid when the current page has items.
  const hasProjects = visibleProjects.length > 0;

  const goToPage = (page) => {
    const safePage = Math.min(Math.max(page, 1), totalPages);
    const params = new URLSearchParams(searchParams.toString());

    if (safePage === 1) {
      params.delete("page");
    } else {
      params.set("page", String(safePage));
    }

    const query = params.toString();
    router.push(query ? `/projects?${query}` : "/projects", { scroll: false });
  };

  return (
    <div className="flex flex-col gap-8">
      {hasProjects ? (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <li key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-white/10 bg-white/5 px-5 py-8 text-center text-sm text-slate-300">
          {t.projects.empty}
        </p>
      )}

      {totalPages > 1 && (
        <nav
          aria-label={t.projects.pagination}
          className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 sm:flex-row sm:px-6"
        >
          <p className="text-xs font-semibold text-slate-400 sm:text-sm">
            {t.projects.pageInfo}{" "}
            <span className="ltr-inline font-black text-accent-light">
              {currentPage} / {totalPages}
            </span>
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:border-accent/50 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:bg-white/5 sm:text-sm"
            >
              {t.projects.previous}
            </button>

            <ul className="flex items-center gap-1.5">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => {
                const active = page === currentPage;
                return (
                  <li key={page}>
                    <button
                      type="button"
                      onClick={() => goToPage(page)}
                      aria-current={active ? "page" : undefined}
                      aria-label={`${t.projects.pageInfo} ${page}`}
                      className={`grid h-9 w-9 place-items-center rounded-xl text-sm font-bold transition ${
                        active
                          ? "bg-accent text-white shadow-lg shadow-accent/25"
                          : "border border-white/15 bg-white/5 text-slate-200 hover:border-accent/50 hover:bg-accent/15"
                      }`}
                    >
                      {page}
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:border-accent/50 hover:bg-accent/15 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:bg-white/5 sm:text-sm"
            >
              {t.projects.next}
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
