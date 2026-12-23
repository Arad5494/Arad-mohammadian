"use client";

import Reveal from "@/components/ui/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { profile } from "@/lib/data/profile";

function ContactMethod({ icon, label, children }) {
  return (
    <article className="group glass-card relative overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 sm:p-6">
      <div
        className="pointer-events-none absolute -top-12 -end-12 h-32 w-32 rounded-full bg-accent/20 opacity-0 blur-3xl transition duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="relative flex items-start gap-4">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-accent/10 text-xl text-accent-light transition duration-300 group-hover:scale-110 group-hover:border-accent/50"
          aria-hidden="true"
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-semibold text-slate-400">{label}</h2>
          <div className="mt-1.5 flex flex-col gap-1 text-base font-extrabold text-white sm:text-lg">
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ContactPage() {
  const { t } = useLanguage();
  const page = t.contact;
  const { github, linkedin } = profile.socials;

  const socials = [
    {
      name: page.github,
      href: github,
      icon: "GH",
    },
    {
      name: page.linkedin,
      href: linkedin,
      icon: "in",
    },
  ];

  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} lead={page.lead} />

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <ContactMethod icon="✉" label={page.emailLabel}>
              <a
                href={`mailto:${profile.email}`}
                className="ltr-inline break-all text-base text-white underline decoration-accent/50 decoration-2 underline-offset-4 transition hover:text-accent-light sm:text-lg"
              >
                {profile.email}
              </a>
            </ContactMethod>
          </Reveal>

          <Reveal delay={90}>
            <ContactMethod icon="☎" label={page.phoneLabel}>
              {profile.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="ltr-inline w-fit font-black tracking-wider text-white transition hover:text-accent-light"
                >
                  {phone}
                </a>
              ))}
              <span className="mt-1 text-xs font-normal leading-6 text-slate-400 sm:text-sm">
                {page.phoneNote}
              </span>
            </ContactMethod>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-10">
          <section aria-labelledby="social-title" className="glass-card rounded-3xl p-5 sm:p-7">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 id="social-title" className="text-xl font-extrabold text-white">
                  {page.socialTitle}
                </h2>
                <p className="mt-1.5 text-sm leading-7 text-slate-300">{page.socialText}</p>
              </div>
            </div>

            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {socials.map((social) => (
                <li key={social.name}>
                  {/* Conditional: show a real link when the profile URL is set. */}
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-accent/10"
                      aria-label={`${t.common.openProfile}: ${social.name}`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-sm font-black text-accent-light"
                          aria-hidden="true"
                        >
                          {social.icon}
                        </span>
                        <span className="text-sm font-bold text-white">{social.name}</span>
                      </span>
                      <span
                        className="text-accent-light transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </a>
                  ) : (
                    <div
                      aria-disabled="true"
                      className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-4"
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-sm font-black text-slate-400"
                          aria-hidden="true"
                        >
                          {social.icon}
                        </span>
                        <span className="text-sm font-bold text-slate-300">{social.name}</span>
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                        {t.common.comingSoon}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        <Reveal delay={160} className="mt-10">
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-deep via-navy to-royal p-6 text-center sm:p-10">
            <div
              className="pointer-events-none absolute -top-20 start-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-accent/25 blur-3xl"
              aria-hidden="true"
            />
            <h2 className="relative text-xl font-extrabold text-white sm:text-2xl">
              {page.ctaTitle}
            </h2>
            <p className="relative mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              {page.ctaText}
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-3 text-sm font-bold text-white shadow-lg shadow-accent/25 transition duration-300 hover:-translate-y-0.5 hover:bg-accent-light sm:text-base"
            >
              {page.sendEmail}
            </a>
          </section>
        </Reveal>
      </div>
    </>
  );
}
