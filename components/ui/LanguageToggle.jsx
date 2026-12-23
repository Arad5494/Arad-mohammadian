"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export default function LanguageToggle({ className = "" }) {
  const { locale, toggleLocale, t } = useLanguage();
  const nextLabel = locale === "fa" ? "EN" : "فا";

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={t.common.languageToggle}
      title={t.common.languageToggle}
      className={`group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-white transition duration-300 hover:border-accent/60 hover:bg-accent/10 sm:text-sm ${className}`}
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-accent/20 text-[10px] text-accent-light transition group-hover:bg-accent group-hover:text-white">
        ⇄
      </span>
      <span className="ltr-inline">{nextLabel}</span>
    </button>
  );
}
