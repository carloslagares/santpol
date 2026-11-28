"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PropertyCard } from "@/components/property/PropertyCard";
import { ConciergeStarter } from "@/components/concierge/ConciergeStarter";
import { Eyebrow, Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/data/images";
import { formatDate } from "@/lib/format";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import {
  getArticles,
  getCollections,
  getDestinations,
  getFeaturedProperties,
  getPropertiesByCollection,
  getPropertiesByDestination,
} from "@/lib/repository";

export default function HomeView() {
  const { t, locale } = usePrefs();
  const featured = getFeaturedProperties(7);
  const [lead, second, third, ...rest] = featured;
  const destinations = getDestinations();
  const collections = getCollections();
  const articles = getArticles().slice(0, 3);

  const services =
    locale === "es"
      ? ["Búsqueda privada de propiedades", "Asistencia a compradores internacionales", "Asesoramiento en la adquisición", "Venta exclusiva de propiedades", "Búsqueda de inversiones", "Asistencia en la reubicación", "Oportunidades fuera de mercado"]
      : ["Private property search", "International buyer assistance", "Property acquisition advisory", "Exclusive property sales", "Investment property sourcing", "Relocation assistance", "Off-market opportunities"];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest text-ivory">
        <Image
          src={media(img.modernDusk, 2600, 82)}
          alt={locale === "es" ? "Residencia contemporánea iluminada al anochecer" : "Contemporary residence illuminated at dusk"}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,26,23,0.5)_0%,rgba(15,26,23,0)_28%,rgba(15,26,23,0.25)_55%,rgba(15,26,23,0.88)_100%)]" aria-hidden />
        <div className="absolute inset-0 bg-forest/35 md:hidden" aria-hidden />
        <div className="container-sp relative pb-10 pt-40 md:pb-14">
                    <h1 className="max-w-4xl font-display text-[clamp(2.7rem,5.4vw,5.4rem)] font-normal leading-[1.04] tracking-[-0.01em]">
            {t.brand.tagline1}
            <br />
            <em className="font-light italic text-ivory/90">{t.brand.tagline2}</em>
          </h1>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-[1.05rem] leading-relaxed text-ivory/85">{t.home.heroLede}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/concierge" className="btn btn-light">
                {locale === "es" ? "Iniciar mi encargo privado" : "Begin your private brief"}
              </Link>
              <Link href="/buy" className="btn btn-ghost-light">
                {t.home.explore}
              </Link>
            </div>
          </div>
          <div className="mt-12">
            <ConciergeStarter />
          </div>
        </div>
      </section>

      {/* ── Concierge: how it works ─────────────────────── */}
      <section className="section-sp border-b border-line" aria-labelledby="cc-title">
        <div className="container-sp grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>{locale === "es" ? "Concierge privado" : "Private concierge"}</Eyebrow>
            <h2 id="cc-title" className="display-lg mt-6">
              {locale === "es" ? "Usted nos dice cómo quiere vivir. Nosotros hacemos el resto." : "Tell us how you want to live. We do everything else."}
            </h2>
            <Link href="/concierge" className="btn btn-primary mt-10">
              {locale === "es" ? "Iniciar mi encargo" : "Begin your brief"}
            </Link>
          </Reveal>
          <ol className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {(locale === "es"
              ? [
                  ["Su encargo", "Estilo de vida, presupuesto, familia, plazos. No hace falta elegir destino."],
                  ["Una selección a medida", "Le recomendamos lo que encaja de nuestro inventario, incluido lo que no se publica."],
                  ["Un viaje de descubrimiento", "Le recogemos en el aeropuerto con chófer, recorremos las zonas y visitamos las casas con su asesor."],
                  ["Todo resuelto", "Negociación, abogados, financiación, residencia y entrega de llaves. Usted solo decide."],
                ]
              : [
                  ["Your brief", "Lifestyle, budget, family, timing. No need to pick a destination."],
                  ["A selection made for you", "We recommend what fits from our inventory — including what is never published."],
                  ["A discovery journey", "Your chauffeur collects you at the airport; we tour the areas and view the houses with your advisor."],
                  ["Everything handled", "Negotiation, lawyers, finance, residency and keys. You only decide."],
                ]
            ).map(([h, p], i) => (
              <Reveal as="li" key={h} delay={i * 0.06} className="bg-ivory p-8 md:p-10">
                <span className="font-display text-sm text-champagne">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-[1.7rem] leading-tight">{h}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Featured residences ─────────────────────────── */}
      <section className="section-sp">
        <div className="container-sp">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <Reveal className="md:col-span-7">
              <Eyebrow>{t.home.featuredEyebrow}</Eyebrow>
              <h2 className="display-lg mt-6">{t.home.featuredTitle}</h2>
            </Reveal>
            <Reveal className="md:col-span-4 md:col-start-9" delay={0.1}>
              <p className="lede">{t.home.featuredLede}</p>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-12 md:mt-24">
            {lead && (
              <Reveal className="md:col-span-7">
                <PropertyCard property={lead} variant="large" priority />
              </Reveal>
            )}
            <div className="grid gap-16 md:col-span-4 md:col-start-9 md:pt-32">
              {second && (
                <Reveal delay={0.1}>
                  <PropertyCard property={second} variant="compact" />
                </Reveal>
              )}
              {third && (
                <Reveal delay={0.15}>
                  <PropertyCard property={third} variant="compact" />
                </Reveal>
              )}
            </div>
          </div>
          <div className="mt-20 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
            {rest.slice(0, 4).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.06}>
                <PropertyCard property={p} variant="compact" />
              </Reveal>
            ))}
          </div>
          <div className="mt-20 flex justify-center">
            <Link href="/buy" className="link-arrow text-forest">
              {t.home.viewAll} <ArrowRight size={14} strokeWidth={1.4} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Destinations ────────────────────────────────── */}
      <section className="bg-ivory-deep section-sp" aria-labelledby="dest-title">
        <div className="container-sp">
          <Reveal>
            <Eyebrow>{t.home.destinationsEyebrow}</Eyebrow>
            <h2 id="dest-title" className="display-lg mt-6 max-w-3xl">
              {t.home.destinationsTitle}
            </h2>
          </Reveal>
        </div>
        <div className="container-sp mt-16 space-y-24 md:space-y-32">
          {destinations.map((d, i) => {
            const count = getPropertiesByDestination(d.slug).length;
            const flip = i % 2 === 1;
            return (
              <Reveal key={d.slug} className="grid items-center gap-10 md:grid-cols-12">
                <Link
                  href={`/destinations/${d.slug}`}
                  className={`img-zoom relative block aspect-[4/3] overflow-hidden md:col-span-7 ${flip ? "md:order-2 md:col-start-6" : ""}`}
                >
                  <Image src={media(d.heroImage, 1600)} alt={d.name[locale]} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
                </Link>
                <div className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                  <p className="eyebrow text-subtle">
                    {String(i + 1).padStart(2, "0")} · {d.kicker[locale]}
                  </p>
                  <h3 className="display-md mt-4">{d.name[locale]}</h3>
                  <p className="lede mt-6">{d.intro[locale]}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-[0.8rem] text-muted">
                    {d.areas.slice(0, 5).map((a) => (
                      <li key={a.name}>{a.name}</li>
                    ))}
                  </ul>
                  <Link href={`/destinations/${d.slug}`} className="link-arrow mt-10 text-forest">
                    {t.home.discover} · {count} {locale === "es" ? "residencias" : "residences"} <ArrowRight size={14} strokeWidth={1.4} />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── The SANTPOL Collection ──────────────────────── */}
      <section className="section-sp" aria-labelledby="col-title">
        <div className="container-sp flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <Eyebrow>{t.home.collectionEyebrow}</Eyebrow>
            <h2 id="col-title" className="display-lg mt-6">
              {t.home.collectionTitle}
            </h2>
          </Reveal>
          <Link href="/collections" className="link-arrow self-start text-forest md:self-auto">
            {t.nav.collections} <ArrowRight size={14} strokeWidth={1.4} />
          </Link>
        </div>
        <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:thin]">
          <ul className="flex gap-5 px-[var(--sp-gutter)] xl:px-[max(var(--sp-gutter),calc((100vw-var(--sp-max))/2+var(--sp-gutter)))]">
            {collections.map((c) => (
              <li key={c.slug} className="w-[72vw] shrink-0 sm:w-[340px]">
                <Link href={`/collections/${c.slug}`} className="group block">
                  <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-sand">
                    <Image src={media(c.image, 800)} alt="" fill sizes="340px" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" aria-hidden />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ivory">
                      <p className="eyebrow text-ivory/70">{getPropertiesByCollection(c.slug).length} {locale === "es" ? "residencias" : "residences"}</p>
                      <h3 className="mt-2 font-display text-[1.75rem] leading-tight">{c.name[locale]}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted">{c.description[locale]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Private brokerage ───────────────────────────── */}
      <section className="bg-forest text-ivory section-sp" aria-labelledby="svc-title">
        <div className="container-sp grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-4 text-champagne-soft">
              <span className="h-px w-8 bg-current" />
              {t.home.servicesEyebrow}
            </p>
            <h2 id="svc-title" className="display-lg mt-6">
              {t.home.servicesTitle}
            </h2>
            <p className="mt-8 max-w-md leading-relaxed text-ivory/70">{t.home.servicesLede}</p>
            <Link href="/contact?topic=advisor" className="btn btn-light mt-12">
              {t.home.speak}
            </Link>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-ivory/15">
              {services.map((s, i) => (
                <Reveal as="li" key={s} delay={i * 0.04} className="flex items-baseline gap-8 border-b border-ivory/15 py-6">
                  <span className="font-display text-sm text-champagne-soft">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.6rem] leading-tight md:text-[1.9rem]">{s}</span>
                </Reveal>
              ))}
            </ol>
            <Link href="/services" className="link-arrow mt-10 text-ivory">
              {t.nav.services} <ArrowRight size={14} strokeWidth={1.4} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Journal ─────────────────────────────────────── */}
      <section className="section-sp" aria-labelledby="journal-title">
        <div className="container-sp">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-line pb-10 md:flex-row md:items-end">
            <div>
              <Eyebrow>{t.home.journalEyebrow}</Eyebrow>
              <h2 id="journal-title" className="display-lg mt-6 max-w-2xl">
                {t.home.journalTitle}
              </h2>
            </div>
            <Link href="/journal" className="link-arrow self-start text-forest md:self-auto">
              {t.home.readJournal} <ArrowRight size={14} strokeWidth={1.4} />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-12">
            {articles.map((a, i) => (
              <Reveal key={a.slug} delay={i * 0.08} className={i === 0 ? "md:col-span-6" : "md:col-span-3"}>
                <Link href={`/journal/${a.slug}`} className="group block">
                  <div className={`img-zoom relative overflow-hidden bg-sand ${i === 0 ? "aspect-[4/3]" : "aspect-[3/4]"}`}>
                    <Image src={media(a.image, 1200)} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
                  </div>
                  <p className="eyebrow mt-6 text-champagne">
                    {a.category[locale]} · {formatDate(a.publishedAt, locale)}
                  </p>
                  <h3 className={`mt-3 font-display leading-tight group-hover:text-forest ${i === 0 ? "text-[2rem]" : "text-[1.45rem]"}`}>
                    {a.title[locale]}
                  </h3>
                  {i === 0 && <p className="mt-4 text-muted">{a.excerpt[locale]}</p>}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
