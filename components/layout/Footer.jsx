"use client";

import BackToTop from "@/components/layout/BackToTop";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink/80">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-start">
          <p className="text-base font-extrabold text-white">{t.common.brand}</p>
          <p className="mt-1 text-sm text-slate-400">{t.common.name}</p>
          <p className="mt-1 text-sm text-slate-400">{t.footer.tagline}</p>
          <p className="mt-2 text-xs text-slate-500">
            © {year} — {t.footer.rights} · {t.footer.builtWith}
          </p>
        </div>
        <BackToTop />
      </div>
    </footer>
  );
}
