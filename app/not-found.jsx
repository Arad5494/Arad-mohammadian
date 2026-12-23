"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <p className="ltr-inline text-7xl font-black text-gradient sm:text-8xl">404</p>
      <h1 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
        {t.notFound.title}
      </h1>
      <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">{t.notFound.text}</p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-white transition hover:bg-accent-light sm:text-base"
      >
        {t.notFound.backHome}
      </Link>
    </section>
  );
}
