"use client";

import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import { ProjectGridSkeleton } from "@/components/projects/ProjectSkeleton";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.projects.eyebrow}
        title={t.projects.title}
        lead={t.projects.lead}
      />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Suspense fallback={<ProjectGridSkeleton />}>
          <ProjectsExplorer />
        </Suspense>
      </div>
    </>
  );
}
