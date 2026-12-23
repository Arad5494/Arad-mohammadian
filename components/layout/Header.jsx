"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LanguageToggle from "@/components/ui/LanguageToggle";
import { useLanguage } from "@/components/providers/LanguageProvider";

const NAV_ITEMS = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/skills", key: "skills" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
];

function isActivePath(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 text-base font-extrabold text-white sm:text-lg"
          aria-label={t.common.name}
        >
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-royal via-violet-deep to-navy text-sm font-black text-accent-light shadow-lg shadow-royal/40 transition duration-300 group-hover:scale-105 group-hover:shadow-accent/30">
            {"</>"}
          </span>
          <span className="transition-colors group-hover:text-accent-light">{t.common.brand}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.menu}>
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${active
                    ? "bg-accent/15 text-accent-light"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
              >
                {t.nav[item.key]}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-light transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0"
                    }`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-accent/60 hover:bg-accent/10 lg:hidden"
          >
            <span className="relative flex h-4 w-5 flex-col justify-between" aria-hidden="true">
              <span
                className={`h-0.5 w-full rounded-full bg-current transition duration-300 ${isMenuOpen ? "translate-y-1.75 rotate-45" : ""
                  }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition duration-300 ${isMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition duration-300 ${isMenuOpen ? "-translate-y-1.75 -rotate-45" : ""
                  }`}
              />
            </span>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t.nav.menu}
          className="border-t border-white/10 bg-navy/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${active
                        ? "bg-accent/15 text-accent-light"
                        : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`}
                  >
                    {t.nav[item.key]}
                    <span aria-hidden="true" className={active ? "text-accent-light" : "text-slate-500"}>
                      {active ? "●" : "←"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
