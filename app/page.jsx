"use client";

import AboutPreview from "@/components/home/AboutPreview";
import CtaSection from "@/components/home/CtaSection";
import Hero from "@/components/home/Hero";
import SkillsPreview from "@/components/home/SkillsPreview";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <Hero />
      <AboutPreview />
      <SkillsPreview />
      <CtaSection
        href="/projects"
        eyebrow={t.home.projects.eyebrow}
        title={t.home.projects.title}
        text={t.home.projects.text}
        buttonLabel={t.common.viewAllProjects}
      />
      <CtaSection
        href="/contact"
        eyebrow={t.home.contact.eyebrow}
        title={t.home.contact.title}
        text={t.home.contact.text}
        buttonLabel={t.common.contactMe}
        variant="outline"
      />
    </>
  );
}
