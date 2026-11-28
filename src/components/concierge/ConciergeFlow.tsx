"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Car, Check, KeyRound, Landmark, Plane, RotateCcw, Scale, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { usePrice } from "@/components/property/PropertyCard";
import {
  BUDGETS,
  EMPTY_BRIEF,
  LIFESTYLES,
  buildJourney,
  matchProperties,
  summarizeBrief,
  type Brief,
  type Household,
  type Lifestyle,
  type Timing,
} from "@/lib/concierge";
import { formatArea } from "@/lib/format";
import { media } from "@/lib/media";
import { getAdvisor, getDestinations, getProperties } from "@/lib/repository";
import type { DestinationSlug } from "@/lib/types";

const STORE = "santpol:brief";
const STEPS = 4;

export function ConciergeFlow() {
  const { locale, unit } = usePrefs();
  const es = locale === "es";
  const price = usePrice();
  const sp = useSearchParams();
  const [brief, setBrief] = useState<Brief>(EMPTY_BRIEF);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  // Restore a saved brief, or prefill from the homepage starter (?ls=sea,golf&budget=s2&tx=sale)
  useEffect(() => {
    const ls = sp.get("ls");
    if (ls || sp.get("budget")) {
      const tx = sp.get("tx") === "rent" ? "rent" : "sale";
      setBrief({ ...EMPTY_BRIEF, transaction: tx, lifestyles: (ls?.split(",").filter(Boolean) ?? []) as Lifestyle[], budget: sp.get("budget") ?? "" });
      setStep(sp.get("budget") ? 2 : 1);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) ?? "null");
      if (saved?.brief) {
        setBrief(saved.brief);
        setDone(!!saved.done);
      }
    } catch {
      /* ignore */
    }
  }, [sp]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE, JSON.stringify({ brief, done }));
    } catch {
      /* ignore */
    }
  }, [brief, done]);

  const set = (patch: Partial<Brief>) => setBrief((b) => ({ ...b, ...patch }));
  const destinations = getDestinations();
  const matches = useMemo(() => matchProperties(getProperties(), brief), [brief]);
  const journey = useMemo(
    () => buildJourney(matches, Object.fromEntries(destinations.map((d) => [d.slug, d.areas.map((a) => a.name)]))),
    [matches, destinations],
  );

  const canNext = [brief.lifestyles.length > 0, !!brief.budget, true, true][step];
  const next = () => {
    if (step < STEPS - 1) setStep(step + 1);
    else {
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (done) {
    const topDest = matches[0]?.property.destination;
    const advisor = getAdvisor(topDest === "barcelona" ? "barcelona" : topDest === "madrid" ? "madrid" : "caribbean");
    const shortlist = matches.slice(0, 6);
    const message = `${summarizeBrief(brief, locale)} ${es ? "Selección" : "Shortlist"}: ${shortlist.map((m) => m.property.title).join(", ")}.`;

    return (
      <div className="pt-[var(--sp-header-h)]">
        {/* Results header */}
        <header className="bg-forest text-ivory">
          <div className="container-sp grid gap-10 py-20 md:grid-cols-12 md:py-28">
            <div className="md:col-span-7">
              <p className="eyebrow flex items-center gap-4 text-champagne-soft">
                <span className="h-px w-8 bg-current" />
                {es ? "Su selección privada" : "Your private selection"}
              </p>
              <h1 className="display-lg mt-6">
                {es ? "Hemos preparado esto para usted." : "We have prepared this for you."}
              </h1>
              <p className="mt-6 max-w-lg leading-relaxed text-ivory/70">
                {es
                  ? "Una primera selección según cómo quiere vivir, y una propuesta de viaje de descubrimiento con chófer. Su asesor la afinará con usted."
                  : "A first selection based on how you want to live, and a proposed chauffeured discovery journey. Your advisor will refine it with you."}
              </p>
            </div>
            <div className="md:col-span-4 md:col-start-9 md:self-end">
              <p className="field-label !text-ivory/50">{es ? "Su encargo" : "Your brief"}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {brief.lifestyles.map((l) => (
                  <li key={l} className="border border-ivory/25 px-3 py-1.5 text-xs">
                    {LIFESTYLES.find((x) => x.id === l)!.label[locale]}
                  </li>
                ))}
                <li className="border border-ivory/25 px-3 py-1.5 text-xs">{BUDGETS[brief.transaction].find((b) => b.id === brief.budget)?.label[locale]}</li>
              </ul>
              <div className="mt-6 flex gap-5 text-[0.65rem] font-semibold uppercase tracking-[0.2em]">
                <button onClick={() => { setDone(false); setStep(0); }} className="flex items-center gap-2 hover:text-champagne-soft">
                  <ArrowLeft size={13} /> {es ? "Ajustar" : "Refine"}
                </button>
                <button onClick={() => { setBrief(EMPTY_BRIEF); setDone(false); setStep(0); }} className="flex items-center gap-2 text-ivory/60 hover:text-ivory">
                  <RotateCcw size={13} /> {es ? "Empezar de nuevo" : "Start again"}
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Shortlist */}
        <section className="section-sp !pt-20">
          <div className="container-sp">
            <p className="eyebrow flex items-center gap-4 text-champagne">
              <span className="h-px w-8 bg-current" />
              {es ? `${shortlist.length} residencias recomendadas` : `${shortlist.length} recommended residences`}
            </p>
            {shortlist.length === 0 ? (
              <div className="mt-10 border border-line bg-paper p-10">
                <p className="font-display text-3xl">{es ? "Nada publicado encaja todavía." : "Nothing published fits yet."}</p>
                <p className="mt-4 max-w-xl text-muted">
                  {es
                    ? "Es habitual: la mayor parte de lo que buscamos para nuestros clientes no se publica. Su asesor iniciará una búsqueda privada y fuera de mercado."
                    : "That is common: most of what we find for our clients is never published. Your advisor will start a private, off-market search."}
                </p>
              </div>
            ) : (
              <ol className="mt-12 divide-y divide-line border-y border-line">
                {shortlist.map((m, i) => {
                  const p = m.property;
                  const cover = p.images.find((x) => !x.confidential) ?? p.images[0];
                  return (
                    <li key={p.id}>
                      <Link href={`/properties/${p.slug}`} className="group grid gap-6 py-10 md:grid-cols-12 md:items-center">
                        <span className="hidden font-display text-[2.4rem] text-champagne md:col-span-1 md:block">{String(i + 1).padStart(2, "0")}</span>
                        <div className="img-zoom relative aspect-[4/3] overflow-hidden bg-sand md:col-span-4">
                          <Image src={media(cover.src, 900)} alt={cover.alt[locale]} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                        </div>
                        <div className="md:col-span-5 md:pl-6">
                          <p className="eyebrow text-subtle">{p.neighborhood} · {p.city}</p>
                          <h3 className="mt-2 font-display text-[2rem] leading-tight group-hover:text-forest">{p.title}</h3>
                          <p className="mt-2 text-forest">{price(p)}</p>
                          <p className="mt-1 text-xs text-muted">
                            {[p.bedrooms && `${p.bedrooms} ${es ? "dorm." : "bd"}`, p.builtArea && formatArea(p.builtArea, unit, locale)].filter(Boolean).join(" · ")}
                          </p>
                          <ul className="mt-5 space-y-1.5">
                            {m.reasons.slice(0, 4).map((r, k) => (
                              <li key={k} className="flex items-start gap-3 text-sm text-muted">
                                <Check size={14} strokeWidth={1.6} className="mt-1 shrink-0 text-champagne" />
                                {r[locale]}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="md:col-span-2 md:text-right">
                          <p className="field-label">{es ? "Afinidad" : "Fit"}</p>
                          <p className="font-display text-[2.2rem] leading-none text-forest">{m.fit}%</p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            )}
            <p className="mt-6 text-xs text-subtle">
              {es
                ? "Selección automática de demostración a partir del inventario de prueba. En el servicio real, cada selección la revisa personalmente un asesor."
                : "Automated demonstration selection from the test inventory. In the real service, every selection is reviewed personally by an advisor."}
            </p>
          </div>
        </section>

        {/* Journey */}
        {journey.length > 0 && (
          <section className="border-t border-line bg-ivory-deep section-sp">
            <div className="container-sp grid gap-16 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="eyebrow flex items-center gap-4 text-champagne">
                  <span className="h-px w-8 bg-current" />
                  {es ? "Viaje de descubrimiento" : "Discovery journey"}
                </p>
                <h2 className="display-md mt-6">{es ? "Le recogemos. Le enseñamos. Usted decide." : "We collect you. We show you. You decide."}</h2>
                <p className="mt-6 leading-relaxed text-muted">
                  {es
                    ? "Una propuesta de itinerario con chófer privado, su asesor a su lado y visitas preparadas de antemano. Fechas y ritmo, a su medida."
                    : "A proposed itinerary with a private chauffeur, your advisor beside you and viewings prepared in advance. Dates and pace, entirely yours."}
                </p>
              </div>
              <ol className="relative space-y-12 border-l border-line-strong pl-8 lg:col-span-7 lg:col-start-6">
                {journey.map((day, di) => (
                  <li key={di}>
                    <span className="absolute -left-[5px] mt-2 h-[9px] w-[9px] bg-forest" aria-hidden />
                    <p className="eyebrow text-champagne">
                      {es ? "Día" : "Day"} {di + 1} · {destinations.find((d) => d.slug === day.destination)?.name[locale]}
                    </p>
                    <h3 className="mt-2 font-display text-[1.8rem]">{day.label[locale]}</h3>
                    <ul className="mt-5 divide-y divide-line border-y border-line bg-ivory">
                      {day.stops.map((s, si) => (
                        <li key={si} className="grid grid-cols-[4rem_1fr] gap-4 px-5 py-4">
                          <span className="pt-0.5 text-xs font-semibold tracking-wider text-subtle">{s.time}</span>
                          <div>
                            {s.propertySlug ? (
                              <Link href={`/properties/${s.propertySlug}`} className="font-display text-[1.25rem] hover:text-forest">
                                {s.title[locale]}
                              </Link>
                            ) : (
                              <p className="font-display text-[1.25rem]">{s.title[locale]}</p>
                            )}
                            <p className="mt-1 text-sm text-muted">{s.detail[locale]}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Everything handled */}
        <section className="section-sp">
          <div className="container-sp">
            <p className="eyebrow flex items-center gap-4 text-champagne">
              <span className="h-px w-8 bg-current" />
              {es ? "Nos ocupamos de todo" : "We take care of everything"}
            </p>
            <ul className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
              {[
                [Plane, es ? "Viaje y alojamiento" : "Travel & stay", es ? "Vuelos, aviación privada y alojamiento coordinados." : "Flights, private aviation and accommodation, coordinated."],
                [Car, es ? "Chófer privado" : "Private chauffeur", es ? "Recogida en el aeropuerto y traslados durante toda la estancia." : "Airport pick-up and transfers throughout your stay."],
                [Sparkles, es ? "Visitas preparadas" : "Prepared viewings", es ? "Dossiers, planos y propietarios disponibles antes de llegar." : "Dossiers, floor plans and owners lined up before you arrive."],
                [Scale, es ? "Legal y fiscal" : "Legal & tax", es ? "Abogados, notarios y fiscalistas independientes en cada país." : "Independent lawyers, notaries and tax advisers in each country."],
                [Landmark, es ? "Financiación y residencia" : "Finance & residency", es ? "Bancos privados y, si procede, trámites de residencia." : "Private banks and, where relevant, residency formalities."],
                [KeyRound, es ? "Entrega de llaves y después" : "Keys and beyond", es ? "Reforma, interiorismo, gestión y alquiler tras la compra." : "Renovation, interiors, management and rental after purchase."],
              ].map(([Icon, h, p]) => {
                const I = Icon as typeof Plane;
                return (
                  <li key={h as string} className="bg-ivory p-8">
                    <I size={20} strokeWidth={1.1} className="text-champagne" />
                    <h3 className="mt-5 font-display text-[1.5rem]">{h as string}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p as string}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Arrange */}
        <section className="bg-forest py-24 text-ivory">
          <div className="container-sp grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="eyebrow text-champagne-soft">{es ? "Su asesor" : "Your advisor"}</p>
              <p className="mt-4 font-display text-[1.8rem]">{advisor.name}</p>
              <p className="text-sm text-ivory/60">{advisor.role[locale]} · {advisor.languages.join(" · ")}</p>
              <h2 className="display-md mt-10">{es ? "Organizar mi viaje de descubrimiento" : "Arrange my discovery journey"}</h2>
              <p className="mt-5 max-w-sm text-ivory/60">
                {es ? "Indíquenos fechas aproximadas. Su selección y su encargo se adjuntan automáticamente." : "Share approximate dates. Your selection and brief are attached automatically."}
              </p>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <InquiryForm kind="viewing" tone="dark" defaultMessage={message} />
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ───────────────────────────── Brief steps ───────────────────────────── */
  const titles = es
    ? ["¿Cómo quiere vivir?", "¿Compra o alquiler, y con qué presupuesto?", "¿Algún lugar en mente?", "Cuéntenos un poco más"]
    : ["How do you want to live?", "Buying or renting, and your budget?", "Anywhere in mind?", "Tell us a little more"];
  const subs = es
    ? ["Elija lo que de verdad importa. Hasta cuatro.", "Las cifras se tratan con total discreción.", "O déjenos recomendarle. A menudo es lo mejor.", "Para preparar su selección y su viaje."]
    : ["Choose what truly matters. Up to four.", "Figures are treated with complete discretion.", "Or let us recommend. It is often the best way.", "So we can prepare your selection and journey."];

  return (
    <div className="flex min-h-[100svh] flex-col bg-ivory pt-[var(--sp-header-h)]">
      <div className="container-sp flex flex-1 flex-col py-12 md:py-20">
        <div className="flex items-center justify-between">
          <p className="eyebrow flex items-center gap-4 text-champagne">
            <span className="h-px w-8 bg-current" />
            {es ? "Concierge privado" : "Private concierge"}
          </p>
          <p className="text-xs tracking-[0.2em] text-subtle">
            {step + 1} / {STEPS}
          </p>
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <div className="h-px bg-forest transition-all duration-700" style={{ width: `${((step + 1) / STEPS) * 100}%` }} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
            className="flex-1 pt-12"
          >
            <h1 className="display-lg max-w-3xl">{titles[step]}</h1>
            <p className="lede mt-4">{subs[step]}</p>

            <div className="mt-12">
              {step === 0 && (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {LIFESTYLES.map((l) => {
                    const on = brief.lifestyles.includes(l.id);
                    const full = !on && brief.lifestyles.length >= 4;
                    return (
                      <button
                        key={l.id}
                        type="button"
                        aria-pressed={on}
                        disabled={full}
                        onClick={() => setBrief((b) => ({ ...b, lifestyles: b.lifestyles.includes(l.id) ? b.lifestyles.filter((x) => x !== l.id) : b.lifestyles.length < 4 ? [...b.lifestyles, l.id] : b.lifestyles }))}
                        className={`group relative border p-6 text-left transition-colors duration-300 disabled:opacity-40 ${
                          on ? "border-forest bg-forest text-ivory" : "border-line-strong hover:border-forest"
                        }`}
                      >
                        <span className={`absolute right-5 top-5 flex h-5 w-5 items-center justify-center border ${on ? "border-ivory" : "border-line-strong"}`}>
                          {on && <Check size={12} strokeWidth={2} />}
                        </span>
                        <span className="block pr-8 font-display text-[1.55rem] leading-tight">{l.label[locale]}</span>
                        <span className={`mt-3 block text-sm ${on ? "text-ivory/70" : "text-muted"}`}>{l.hint[locale]}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 1 && (
                <div className="max-w-3xl space-y-10">
                  <div className="flex gap-2">
                    {(["sale", "rent"] as const).map((tx) => (
                      <button key={tx} type="button" className="chip !h-11 !px-6" aria-pressed={brief.transaction === tx} onClick={() => set({ transaction: tx, budget: "" })}>
                        {tx === "sale" ? (es ? "Comprar" : "Buy") : es ? "Alquilar (larga estancia)" : "Rent (long term)"}
                      </button>
                    ))}
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {BUDGETS[brief.transaction].map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        aria-pressed={brief.budget === b.id}
                        onClick={() => set({ budget: b.id })}
                        className={`border px-6 py-7 text-left font-display text-[1.7rem] transition-colors ${
                          brief.budget === b.id ? "border-forest bg-forest text-ivory" : "border-line-strong hover:border-forest"
                        }`}
                      >
                        {b.label[locale]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-3 md:grid-cols-4">
                  <button
                    type="button"
                    aria-pressed={brief.destinations.length === 0}
                    onClick={() => set({ destinations: [] })}
                    className={`flex flex-col justify-end border p-6 text-left transition-colors md:aspect-[3/4] ${
                      brief.destinations.length === 0 ? "border-forest bg-forest text-ivory" : "border-line-strong hover:border-forest"
                    }`}
                  >
                    <Sparkles size={20} strokeWidth={1.1} className="text-champagne" />
                    <span className="mt-4 font-display text-[1.7rem] leading-tight">{es ? "Recomiéndenme" : "Recommend for me"}</span>
                    <span className="mt-2 text-sm opacity-70">{es ? "Según mi estilo de vida" : "Based on my lifestyle"}</span>
                  </button>
                  {destinations.map((d) => {
                    const on = brief.destinations.includes(d.slug);
                    return (
                      <button
                        key={d.slug}
                        type="button"
                        aria-pressed={on}
                        onClick={() =>
                          set({ destinations: on ? brief.destinations.filter((x) => x !== d.slug) : [...brief.destinations, d.slug as DestinationSlug] })
                        }
                        className={`group relative aspect-[16/9] overflow-hidden text-left md:aspect-[3/4] ${on ? "outline outline-2 outline-offset-2 outline-forest" : ""}`}
                      >
                        <Image src={media(d.heroImage, 700)} alt="" fill sizes="25vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                        <span className="absolute inset-0 bg-gradient-to-t from-forest/85 to-transparent" />
                        <span className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                          <span className="block font-display text-[1.8rem] leading-none">{d.name[locale]}</span>
                          <span className="mt-2 block text-xs opacity-80">{d.kicker[locale]}</span>
                        </span>
                        {on && (
                          <span className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center bg-ivory text-forest">
                            <Check size={14} strokeWidth={2} />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {step === 3 && (
                <div className="grid max-w-4xl gap-12 md:grid-cols-2">
                  <fieldset>
                    <legend className="field-label">{es ? "¿Quién vivirá allí?" : "Who will live there?"}</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(
                        [
                          ["couple", es ? "Pareja" : "A couple"],
                          ["family", es ? "Familia" : "Family"],
                          ["extended", es ? "Familia amplia e invitados" : "Extended family & guests"],
                          ["investor", es ? "Inversión" : "Investment"],
                        ] as [Household, string][]
                      ).map(([v, l]) => (
                        <button key={v} type="button" className="chip" aria-pressed={brief.household === v} onClick={() => set({ household: v, minBedrooms: v === "extended" ? 5 : v === "family" ? 4 : brief.minBedrooms })}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="field-label">{es ? "Dormitorios mínimos" : "Minimum bedrooms"}</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[0, 2, 3, 4, 5, 6].map((n) => (
                        <button key={n} type="button" className="chip" aria-pressed={brief.minBedrooms === n} onClick={() => set({ minBedrooms: n })}>
                          {n === 0 ? (es ? "Indiferente" : "Any") : `${n}+`}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <fieldset className="md:col-span-2">
                    <legend className="field-label">{es ? "¿Cuándo?" : "When?"}</legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(
                        [
                          ["now", es ? "Lo antes posible" : "As soon as possible"],
                          ["6m", es ? "En los próximos 6 meses" : "Within 6 months"],
                          ["12m", es ? "En el próximo año" : "Within a year"],
                          ["exploring", es ? "Explorando" : "Just exploring"],
                        ] as [Timing, string][]
                      ).map(([v, l]) => (
                        <button key={v} type="button" className="chip" aria-pressed={brief.timing === v} onClick={() => set({ timing: v })}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="sticky bottom-0 -mx-[var(--sp-gutter)] mt-16 flex items-center justify-between border-t border-line bg-ivory/95 px-[var(--sp-gutter)] py-5 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setStep(Math.max(0, step - 1))}
            className={`flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${step === 0 ? "invisible" : ""}`}
          >
            <ArrowLeft size={14} /> {es ? "Atrás" : "Back"}
          </button>
          <button type="button" disabled={!canNext} onClick={next} className="btn btn-primary disabled:opacity-40">
            {step === STEPS - 1 ? (es ? "Ver mi selección" : "See my selection") : es ? "Continuar" : "Continue"} <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
