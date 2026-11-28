"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { Wordmark } from "./Wordmark";

/** Routes that open on a full-bleed dark image: the header starts transparent there. */
const IMMERSIVE = [/^\/?$/, /^\/destinations\/[^/]+\/?$/, /^\/sell\/?$/, /^\/about\/?$/, /^\/collections(\/[^/]+)?\/?$/, /^\/services\/?$/];

export function Header() {
  const { t, locale, currency, setLocale, setCurrency, favorites } = usePrefs();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const immersive = IMMERSIVE.some((r) => r.test(pathname));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || !immersive;
  const nav = [
    { href: "/concierge", label: locale === "es" ? "Concierge" : "Concierge" },
    { href: "/buy", label: t.nav.buy },
    { href: "/rent", label: t.nav.rent },
    { href: "/destinations", label: t.nav.destinations },
    { href: "/sell", label: t.nav.sell },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ${
          solid ? "border-b border-line bg-ivory/95 text-charcoal backdrop-blur-md" : "border-b border-transparent text-ivory"
        }`}
        style={{ height: "var(--sp-header-h)" }}
      >
        <div className="container-sp flex h-full items-center justify-between gap-6">
          <Wordmark />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={pathname.startsWith(n.href) ? "page" : undefined}
                className="link-underline text-[0.72rem] font-medium uppercase tracking-[0.16em]"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4 md:gap-5">
            <div className="hidden items-center gap-4 text-[0.68rem] font-semibold tracking-[0.14em] md:flex">
              <Toggle
                label={t.prefs.language}
                options={[
                  ["en", "EN"],
                  ["es", "ES"],
                ]}
                value={locale}
                onChange={(v) => setLocale(v as "en" | "es")}
              />
              <span className="h-3 w-px bg-current opacity-30" />
              <Toggle
                label={t.prefs.currency}
                options={[
                  ["EUR", "€"],
                  ["USD", "$"],
                ]}
                value={currency}
                onChange={(v) => setCurrency(v as "EUR" | "USD")}
              />
            </div>
            <Link href="/saved" aria-label={`${t.nav.saved} (${favorites.length})`} className="relative p-1">
              <Heart size={18} strokeWidth={1.3} />
              {favorites.length > 0 && (
                <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center bg-champagne px-1 text-[9px] font-semibold text-ivory">
                  {favorites.length}
                </span>
              )}
            </Link>
            <Link
              href="/concierge"
              className={`hidden h-10 items-center border px-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 xl:inline-flex ${
                solid ? "border-forest text-forest hover:bg-forest hover:text-ivory" : "border-ivory/60 hover:bg-ivory hover:text-forest"
              }`}
            >
              {t.nav.consultation}
            </Link>
            <button className="p-1 lg:hidden" onClick={() => setOpen(true)} aria-label={t.nav.menu} aria-expanded={open}>
              <Menu size={22} strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-forest text-ivory"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
          >
            <div className="container-sp flex items-center justify-between" style={{ height: "var(--sp-header-h)" }}>
              <Wordmark />
              <button onClick={() => setOpen(false)} aria-label={t.nav.close} className="p-1">
                <X size={24} strokeWidth={1.2} />
              </button>
            </div>
            <nav className="container-sp mt-8 flex flex-col gap-5" aria-label="Mobile">
              {[...nav, { href: "/collections", label: t.nav.collections }, { href: "/journal", label: t.nav.journal }, { href: "/saved", label: t.nav.saved }].map(
                (n, i) => (
                  <motion.div key={n.href} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                    <Link href={n.href} className="font-display text-[2rem] leading-none">
                      {n.label}
                    </Link>
                  </motion.div>
                ),
              )}
            </nav>
            <div className="container-sp mt-auto flex flex-col gap-6 pb-10">
              <div className="flex gap-8 text-xs font-semibold tracking-[0.16em]">
                <Toggle label={t.prefs.language} options={[["en", "ENGLISH"], ["es", "ESPAÑOL"]]} value={locale} onChange={(v) => setLocale(v as "en" | "es")} />
                <Toggle label={t.prefs.currency} options={[["EUR", "EUR"], ["USD", "USD"]]} value={currency} onChange={(v) => setCurrency(v as "EUR" | "USD")} />
              </div>
              <Link href="/concierge" className="btn btn-light w-full">
                {t.nav.consultation}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Toggle({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: [string, string][];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-2.5">
      {options.map(([v, l]) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`transition-opacity ${value === v ? "opacity-100" : "opacity-45 hover:opacity-80"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
