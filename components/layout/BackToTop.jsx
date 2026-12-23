"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function BackToTop() {
  const { t } = useLanguage();

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={t.common.backToTop}
      className="group inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-2.5 text-sm font-bold text-accent-light transition duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-lg hover:shadow-accent/30"
    >
      <span
        className="inline-block transition-transform duration-300 group-hover:-translate-y-1"
        aria-hidden="true"
      >
        ↑
      </span>
      <span className="hidden sm:inline">{t.common.backToTop}</span>
    </button>
  );
}
