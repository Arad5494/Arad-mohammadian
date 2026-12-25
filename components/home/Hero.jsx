"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { profile } from "@/lib/data/profile";
import { assetPath } from "@/lib/utils/assetPath";

export default function Hero() {
  const { t, isRtl } = useLanguage();

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      {/* Ambient background lights */}
      <div
        className="pointer-events-none absolute -top-24 -inset-e-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-glow sm:h-96 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -inset-s-32 h-72 w-72 rounded-full bg-royal/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-2 lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent-light sm:text-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
            </span>
            {t.home.badge}
          </p>

          <h1
            id="hero-title"
            className="mt-5 text-3xl font-black leading-[1.35] text-white sm:text-4xl sm:leading-[1.35] lg:text-5xl lg:leading-[1.3]"
          >
            <span className="block">{t.home.titleTop}</span>
            <span className="text-gradient block">{t.home.titleHighlight}</span>
            <span className="block">{t.home.titleBottom}</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
            {t.home.lead}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/25 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-xl hover:shadow-accent/35 sm:text-base"
            >
              {t.common.viewProjects}
              <span
                className={`inline-block transition-transform duration-300 group-hover:translate-x-1 ${
                  isRtl ? "rotate-180 group-hover:-translate-x-1" : ""
                }`}
                aria-hidden="true"
              >
                →
              </span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10 sm:text-base"
            >
              {t.common.contactMe}
            </Link>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:gap-5">
            {t.home.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-[11px] leading-5 text-slate-400 sm:text-xs">
                  {stat.label}
                </dt>
                <dd className="order-1 text-xl font-black text-accent-light sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Photo placeholder with floating frame */}
        <div className="relative mx-auto w-full max-w-sm animate-fade-up [animation-delay:150ms] lg:max-w-md">
          <div
            className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-br from-accent/30 via-royal/40 to-violet-deep/50 blur-2xl animate-glow"
            aria-hidden="true"
          />
          <div className="relative">
            <div className="glass-card relative overflow-hidden rounded-4xl p-3 shadow-2xl shadow-ink/60">
              <div className="relative aspect-4/5 overflow-hidden rounded-3xl border border-dashed border-white/20 bg-linear-to-br from-navy via-royal/80 to-violet-deep">
                {profile.photo ? (
                  <Image
                    src={assetPath(profile.photo)}
                    alt={t.home.photoAlt}
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
                    <div
                      className="relative grid h-24 w-24 place-items-center rounded-full border border-white/15 bg-white/5 text-3xl text-accent-light"
                      aria-hidden="true"
                    >
                      <span className="animate-float-slow">{"</>"}</span>
                    </div>
                    <div>
                      <p className="text-base font-bold text-white">{t.home.photoPlaceholder}</p>
                      <p className="mt-1 text-xs text-slate-400">{t.home.photoHint}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-ink/60 px-4 py-3">
                <div>
                  <p className="text-sm font-extrabold text-white">{t.common.name}</p>
                  <p className="text-xs text-accent-light">{t.common.role}</p>
                </div>
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/15 text-sm text-accent-light animate-spin-slow"
                  aria-hidden="true"
                >
                  ✦
                </span>
              </div>
            </div>

            <span className="glass-card absolute -inset-s-4 top-8 hidden rounded-2xl px-3 py-2 text-xs font-bold text-white shadow-lg animate-float sm:block">
              React.js
            </span>
            <span className="glass-card absolute -inset-e-4 bottom-24 hidden rounded-2xl px-3 py-2 text-xs font-bold text-accent-light shadow-lg animate-float-slow sm:block">
              Next.js
            </span>
            <span className="glass-card absolute -bottom-4 inset-s-10 hidden rounded-2xl px-3 py-2 text-xs font-bold text-white shadow-lg animate-float [animation-delay:1.2s] sm:block">
              Tailwind CSS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
