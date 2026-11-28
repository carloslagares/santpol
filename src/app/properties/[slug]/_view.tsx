"use client";

import { ArrowLeft, Info, Lock, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { Gallery } from "@/components/property/Gallery";
import { PropertyMap, SaveButton, ShareButton } from "@/components/property/PropertyActions";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Eyebrow, Reveal } from "@/components/ui/Reveal";
import { formatArea, formatPrice, isConverted } from "@/lib/format";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getAdvisor, getDestination, getProperty, getSimilarProperties } from "@/lib/repository";


export default function PropertyView({ slug: rawSlug }: { slug: string }) {
  const p = getProperty(rawSlug);
  if (!p) notFound();
  const { t, locale, currency, unit } = usePrefs();
  const advisor = getAdvisor(p.advisorId);
  const destination = getDestination(p.destination);
  const similar = getSimilarProperties(p, 3);
  const price = formatPrice(p, currency, locale, { onRequest: t.property.priceOnRequest, perMonth: t.property.perMonth, from: t.property.from });
  const na = t.property.notDisclosed;

  const specs = [
    [t.property.bedrooms, p.bedrooms ?? na],
    [t.property.bathrooms, p.bathrooms ?? na],
    [t.property.built, p.builtArea ? formatArea(p.builtArea, unit, locale) : na],
    [t.property.plot, p.plotArea ? formatArea(p.plotArea, unit, locale) : "—"],
    [t.property.type, t.types[p.type]],
    ...(p.yearBuilt ? [[t.property.year, p.yearBuilt]] : []),
    [t.property.reference, p.id],
    [t.property.status, t.status[p.status]],
  ];

  const waText = encodeURIComponent(
    locale === "es" ? `Hola, me interesa ${p.title} (${p.id}).` : `Hello, I am interested in ${p.title} (${p.id}).`,
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: p.title,
    description: p.summary[locale],
    url: `https://santpol.example/properties/${p.slug}`,
    image: p.images.filter((i) => !i.confidential).map((i) => i.src),
    ...(p.priceOnRequest ? {} : { offers: { "@type": "Offer", price: p.price, priceCurrency: p.currency } }),
    address: { "@type": "PostalAddress", addressLocality: p.city, addressRegion: p.neighborhood, addressCountry: p.country },
  };

  return (
    <article className="pt-[var(--sp-header-h)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="container-sp flex items-center justify-between py-6">
        <Link
          href={p.transaction === "sale" ? "/buy" : "/rent"}
          className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted hover:text-forest"
        >
          <ArrowLeft size={14} strokeWidth={1.4} /> {p.transaction === "sale" ? t.listing.forSale : t.listing.forRent}
        </Link>
        <div className="flex gap-2">
          <ShareButton title={p.title} />
          <SaveButton id={p.id} />
        </div>
      </div>

      <div className="px-2 md:px-[var(--sp-gutter)]">
        <Gallery images={p.images} title={p.title} />
      </div>

      {/* Title block */}
      <header className="container-sp grid gap-10 pb-12 pt-14 md:grid-cols-12 md:pt-20">
        <div className="md:col-span-8">
          <p className="eyebrow text-champagne">
            {p.neighborhood} · {p.city} · {destination?.name[locale]}
          </p>
          <h1 className="display-lg mt-5">{p.title}</h1>
          <p className="mt-5 font-display text-[1.55rem] italic leading-snug text-muted">{p.tagline[locale]}</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <p className="eyebrow text-subtle">{p.transaction === "sale" ? t.search.buy : t.search.rent}</p>
          <p className="mt-3 font-display text-[2.2rem] leading-none text-forest">{price}</p>
          {isConverted(p, currency) && (
            <p className="mt-2 text-xs text-subtle">
              ≈ {locale === "es" ? "conversión orientativa desde" : "indicative conversion from"} {p.currency}
            </p>
          )}
        </div>
      </header>

      {/* Specs */}
      <div className="container-sp">
        <dl className="grid grid-cols-2 border-y border-line sm:grid-cols-4 lg:grid-cols-8">
          {specs.map(([k, v], i) => (
            <div key={String(k)} className={`px-1 py-6 sm:px-4 ${i % 4 !== 0 ? "sm:border-l sm:border-line" : ""} ${i % 8 !== 0 ? "lg:border-l lg:border-line" : ""}`}>
              <dt className="field-label !mb-2">{k}</dt>
              <dd className="font-display text-[1.35rem] leading-tight">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Body + sidebar */}
      <div className="container-sp grid gap-16 py-20 lg:grid-cols-12">
        <div className="space-y-20 lg:col-span-7">
          {(p.confidential || p.source || p.id.startsWith("SP-")) && (
            <div className="space-y-3">
              {p.confidential && (
                <div className="flex gap-4 border border-champagne/60 bg-paper p-5 text-sm">
                  <Lock size={16} strokeWidth={1.3} className="mt-0.5 shrink-0 text-champagne" />
                  <div>
                    <p className="font-semibold">{t.property.confidential}</p>
                    <p className="mt-1 text-muted">{t.property.confidentialNote}</p>
                  </div>
                </div>
              )}
              <p className="flex gap-3 text-xs text-subtle">
                <Info size={14} strokeWidth={1.3} className="shrink-0" />
                <span>
                  {p.source ? (
                    <>
                      {t.property.source}
                      <a href={p.source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-forest">
                        {p.source.name}
                      </a>
                      . {t.property.sourceNote}
                    </>
                  ) : (
                    t.property.demoListing
                  )}
                </span>
              </p>
            </div>
          )}

          <section>
            <Eyebrow>{t.property.overview}</Eyebrow>
            <p className="mt-8 font-display text-[1.8rem] leading-[1.3] text-charcoal">{p.summary[locale]}</p>
            <div className="mt-10 space-y-6 text-[1.02rem] leading-[1.85] text-muted">
              {p.description.map((d, i) => (
                <p key={i}>{d[locale]}</p>
              ))}
            </div>
          </section>

          <section>
            <Eyebrow>{t.property.features}</Eyebrow>
            <ul className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
              {p.highlights.map((h, i) => (
                <li key={i} className="flex items-baseline gap-5 bg-ivory p-6">
                  <span className="font-display text-sm text-champagne">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.35rem] leading-snug">{h[locale]}</span>
                </li>
              ))}
            </ul>
            <h3 className="field-label mt-12">{t.property.amenities}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
              {p.amenities.map((a) => (
                <li key={a} className="flex items-center gap-3">
                  <span className="h-px w-3 bg-champagne" />
                  {t.amenities[a]}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <Eyebrow>{t.property.floorPlan}</Eyebrow>
            <div className="mt-8 flex aspect-[16/9] flex-col items-center justify-center border border-dashed border-line-strong bg-paper text-center">
              <svg width="120" height="80" viewBox="0 0 120 80" className="text-line-strong" aria-hidden>
                <path d="M2 2h70v34H2zM72 2h46v50H72zM2 36h40v42H2zM42 36h30v42H42zM72 52h46v26H72z" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
              <p className="mt-6 max-w-xs text-sm text-muted">{t.property.floorPlanNote}</p>
            </div>
          </section>

          <section>
            <Eyebrow>{t.property.location}</Eyebrow>
            <h2 className="display-sm mt-6">
              {p.neighborhood}, {p.city}
            </h2>
            {destination && <p className="mt-4 text-muted">{destination.intro[locale]}</p>}
            <div className="mt-8 aspect-[16/10] border border-line">
              <PropertyMap lat={p.coordinates.lat} lng={p.coordinates.lng} approximate={p.confidential} label={p.title} />
            </div>
            <p className="mt-3 text-xs text-subtle">
              {p.confidential ? t.property.approximate : locale === "es" ? "Ubicación orientativa a nivel de barrio (demostración)." : "Indicative neighbourhood-level location (demonstration)."}
            </p>
            <h3 className="field-label mt-10">{t.property.nearby}</h3>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {p.pointsOfInterest.map((poi) => (
                <li key={poi.name} className="flex justify-between gap-6 py-4 text-sm">
                  <span>{poi.name}</span>
                  <span className="text-subtle">{poi.distance}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="space-y-6 lg:sticky lg:top-[calc(var(--sp-header-h)+2rem)]">
            <div className="bg-forest p-8 text-ivory">
              <p className="eyebrow text-champagne-soft">{t.property.advisor}</p>
              <p className="mt-5 font-display text-[1.7rem] leading-tight">{advisor.name}</p>
              <p className="mt-1 text-sm text-ivory/60">{advisor.role[locale]}</p>
              <p className="mt-4 text-xs tracking-wide text-ivory/50">{advisor.languages.join(" · ")}</p>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <a href={`tel:${advisor.phone.replace(/\s/g, "")}`} className="flex h-11 items-center justify-center gap-2 border border-ivory/30 text-[0.62rem] font-semibold uppercase tracking-[0.18em] hover:bg-ivory hover:text-forest">
                  <Phone size={13} strokeWidth={1.4} /> {locale === "es" ? "Llamar" : "Call"}
                </a>
                <a
                  href={`https://wa.me/${advisor.whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center justify-center gap-2 border border-ivory/30 text-[0.62rem] font-semibold uppercase tracking-[0.18em] hover:bg-ivory hover:text-forest"
                >
                  <MessageCircle size={13} strokeWidth={1.4} /> {t.property.whatsapp}
                </a>
              </div>
              <p className="mt-3 text-[0.65rem] text-ivory/40">{locale === "es" ? "Datos de contacto de demostración." : "Demonstration contact details."}</p>
            </div>
            <div className="border border-line bg-paper p-8">
              <p className="font-display text-[1.5rem] leading-tight">{t.property.requestViewing}</p>
              <div className="mt-6">
                <InquiryForm kind="viewing" propertyTitle={p.title} compact />
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Info request band */}
      <section className="bg-forest py-24 text-ivory">
        <div className="container-sp grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow text-champagne-soft">{p.title}</p>
            <h2 className="display-md mt-5">{t.property.requestInfo}</h2>
            <p className="mt-5 max-w-sm text-ivory/60">
              {locale === "es"
                ? "Dossier completo, planos y condiciones, compartidos de forma privada."
                : "Full dossier, floor plans and terms, shared privately."}
            </p>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <InquiryForm kind="info" propertyTitle={p.title} tone="dark" />
          </div>
        </div>
      </section>

      {/* Similar */}
      <section className="section-sp">
        <div className="container-sp">
          <Reveal>
            <Eyebrow>{t.property.similar}</Eyebrow>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((s) => (
              <PropertyCard key={s.id} property={s} variant="compact" />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
