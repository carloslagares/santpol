"use client";

import Link from "next/link";
import { useState } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { Monogram, Wordmark } from "./Wordmark";

export function Footer() {
  const { t, locale, currency, unit, setLocale, setCurrency, setUnit } = usePrefs();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "demo">("idle");

  const cols = [
    {
      title: t.footer.destinations,
      links: [
        ["/destinations/dominican-republic", locale === "es" ? "República Dominicana" : "Dominican Republic"],
        ["/destinations/barcelona", "Barcelona"],
        ["/destinations/madrid", "Madrid"],
        ["/collections", t.nav.collections],
      ],
    },
    {
      title: t.footer.services,
      links: [
        ["/services", t.nav.services],
        ["/buy", t.nav.buy],
        ["/rent", t.nav.rent],
        ["/sell", t.nav.sell],
      ],
    },
    {
      title: t.footer.company,
      links: [
        ["/about", t.nav.about],
        ["/journal", t.nav.journal],
        ["/contact", t.nav.contact],
        ["/saved", t.nav.saved],
      ],
    },
  ];

  return (
    <footer className="bg-forest text-ivory">
      <div className="container-sp grid gap-16 pb-12 pt-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Wordmark size="lg" />
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-ivory/60">
            {t.brand.tagline1} {t.brand.tagline2}
          </p>
          <Monogram className="mt-10 text-champagne-soft" />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="eyebrow text-champagne-soft">{c.title}</h3>
              <ul className="mt-6 space-y-3 text-sm text-ivory/75">
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="link-underline hover:text-ivory">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <h3 className="eyebrow text-champagne-soft">{t.footer.contact}</h3>
            <div className="mt-6 grid gap-6 text-sm text-ivory/75 sm:grid-cols-3">
              {[
                ["Barcelona", "+34 930 000 142"],
                ["Madrid", "+34 910 000 142"],
                ["Punta Cana", "+1 809 555 0142"],
              ].map(([city, tel]) => (
                <div key={city}>
                  <p className="text-ivory">{city}</p>
                  <p className="mt-1">{tel}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-ivory/75">private@santpol.example</p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h3 className="eyebrow text-champagne-soft">{t.footer.newsletter}</h3>
          <p className="mt-6 text-sm text-ivory/60">{t.footer.newsletterLede}</p>
          <form
            noValidate
            className="mt-6"
            onSubmit={(e) => {
              e.preventDefault();
              setState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "demo" : "error");
            }}
          >
            <label htmlFor="nl-email" className="sr-only">
              {t.forms.email}
            </label>
            <div className="flex border-b border-ivory/30 focus-within:border-ivory">
              <input
                id="nl-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setState("idle");
                }}
                placeholder={t.forms.email}
                aria-invalid={state === "error"}
                className="w-full bg-transparent py-3 text-sm placeholder:text-ivory/40 focus:outline-none"
              />
              <button type="submit" className="text-[0.65rem] font-semibold uppercase tracking-[0.2em]">
                {t.footer.subscribe}
              </button>
            </div>
            <p className="mt-3 min-h-[2.5rem] text-xs text-ivory/55" role="status" aria-live="polite">
              {state === "error" && t.forms.invalidEmail}
              {state === "demo" && t.forms.demoBanner}
            </p>
          </form>

          <h3 className="eyebrow mt-8 text-champagne-soft">{t.footer.preferences}</h3>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-xs tracking-[0.12em]">
            <Pref value={locale} options={[["en", "English"], ["es", "Español"]]} onChange={(v) => setLocale(v as "en" | "es")} label={t.prefs.language} />
            <Pref value={currency} options={[["EUR", "EUR"], ["USD", "USD"]]} onChange={(v) => setCurrency(v as "EUR" | "USD")} label={t.prefs.currency} />
            <Pref value={unit} options={[["sqm", "m²"], ["sqft", "sq ft"]]} onChange={(v) => setUnit(v as "sqm" | "sqft")} label={t.prefs.units} />
          </div>
          <div className="mt-8 flex gap-5 text-xs uppercase tracking-[0.18em] text-ivory/60">
            {["Instagram", "LinkedIn", "Pinterest"].map((s) => (
              <a key={s} href="#" aria-label={`${s} (placeholder)`} className="hover:text-ivory">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-sp flex flex-col gap-4 py-8 text-[0.7rem] text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} SANTPOL. {t.footer.rights} {t.footer.demo}
          </p>
          <div className="flex gap-6">
            <Link href="/legal/privacy" className="hover:text-ivory">{t.footer.privacy}</Link>
            <Link href="/legal/notice" className="hover:text-ivory">{t.footer.legal}</Link>
            <Link href="/legal/cookies" className="hover:text-ivory">{t.footer.cookies}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Pref({ value, options, onChange, label }: { value: string; options: [string, string][]; onChange: (v: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex gap-3">
      {options.map(([v, l]) => (
        <button key={v} aria-pressed={value === v} onClick={() => onChange(v)} className={value === v ? "text-ivory" : "text-ivory/40 hover:text-ivory/80"}>
          {l}
        </button>
      ))}
    </div>
  );
}
