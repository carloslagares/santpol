"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/editorial/PageHero";
import { DestinationMap } from "@/components/map/DestinationMap";
import { PropertyCard } from "@/components/property/PropertyCard";
import { Eyebrow, Reveal } from "@/components/ui/Reveal";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getArticles, getDestination, getPropertiesByDestination } from "@/lib/repository";


export default function DestinationView({ slug: rawSlug }: { slug: string }) {
  const d = getDestination(rawSlug);
  if (!d) notFound();
  const { t, locale } = usePrefs();
  const props = getPropertiesByDestination(d.slug);
  const sale = props.filter((p) => p.transaction === "sale");
  const rent = props.filter((p) => p.transaction === "rent");
  const articles = getArticles().filter((a) => a.destination === d.slug);

  return (
    <>
      <PageHero image={d.heroImage} eyebrow={`${t.nav.destinations} · ${d.kicker[locale]}`} title={d.name[locale]} lede={d.intro[locale]} />

      <section className="section-sp">
        <div className="container-sp grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <Eyebrow>{locale === "es" ? "El destino" : "The destination"}</Eyebrow>
            <div className="mt-8 space-y-6 font-display text-[1.6rem] leading-[1.35]">
              {d.body.map((b, i) => (
                <p key={i} className={i > 0 ? "text-muted" : ""}>
                  {b[locale]}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal className="relative aspect-[4/5] md:col-span-5 md:col-start-8" delay={0.1}>
            <Image src={media(d.secondaryImage, 1200)} alt="" fill sizes="40vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-ivory-deep py-20">
        <div className="container-sp">
          <Eyebrow>{locale === "es" ? "Zonas" : "Areas"}</Eyebrow>
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {d.areas.map((a) => (
              <li key={a.name} className="border-b border-line-strong/50 py-5">
                <p className="font-display text-[1.45rem]">{a.name}</p>
                <p className="mt-1 text-sm text-muted">{a.note[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-sp">
        <div className="container-sp">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Eyebrow>{locale === "es" ? "Residencias" : "Residences"}</Eyebrow>
              <h2 className="display-md mt-6">
                {locale === "es" ? `En venta en ${d.name.es}` : `For sale in ${d.name.en}`}
              </h2>
            </div>
            <Link href={`/buy?destination=${d.slug}`} className="link-arrow self-start text-forest md:self-auto">
              {t.home.viewAll} ({sale.length}) <ArrowRight size={14} strokeWidth={1.4} />
            </Link>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {sale.slice(0, 6).map((p) => (
              <PropertyCard key={p.id} property={p} variant="compact" />
            ))}
          </div>
          {rent.length > 0 && (
            <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10">
              <p className="font-display text-2xl">
                {rent.length} {locale === "es" ? "residencias en alquiler" : "residences for rent"}
              </p>
              <Link href={`/rent?destination=${d.slug}`} className="btn btn-outline">
                {t.nav.rent}
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="h-[60vh] border-y border-line">
        <DestinationMap properties={props} center={d.center} />
      </section>

      {articles.length > 0 && (
        <section className="section-sp">
          <div className="container-sp">
            <Eyebrow>{t.home.journalEyebrow}</Eyebrow>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {articles.map((a) => (
                <Link key={a.slug} href={`/journal/${a.slug}`} className="group grid grid-cols-[120px_1fr] gap-6 sm:grid-cols-[180px_1fr]">
                  <div className="img-zoom relative aspect-square overflow-hidden">
                    <Image src={media(a.image, 600)} alt="" fill sizes="180px" className="object-cover" />
                  </div>
                  <div>
                    <p className="eyebrow text-champagne">{a.category[locale]}</p>
                    <p className="mt-2 font-display text-[1.45rem] leading-tight group-hover:text-forest">{a.title[locale]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
