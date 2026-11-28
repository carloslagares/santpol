"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PropertyCard } from "@/components/property/PropertyCard";
import { formatDate } from "@/lib/format";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getArticle, getPropertiesByDestination } from "@/lib/repository";


export default function ArticleView({ slug: rawSlug }: { slug: string }) {
  const a = getArticle(rawSlug);
  if (!a) notFound();
  const { t, locale } = usePrefs();
  const related = a.destination ? getPropertiesByDestination(a.destination).filter((p) => p.transaction === "sale").slice(0, 3) : [];
  return (
    <article className="pt-[var(--sp-header-h)]">
      <header className="container-sp max-w-4xl pb-12 pt-16 text-center md:pt-24">
        <Link href="/journal" className="inline-flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted hover:text-forest">
          <ArrowLeft size={14} strokeWidth={1.4} /> {t.home.journalEyebrow}
        </Link>
        <p className="eyebrow mt-10 text-champagne">{a.category[locale]} · {formatDate(a.publishedAt, locale)} · {a.readingMinutes} {t.common.minutes}</p>
        <h1 className="display-lg mt-6">{a.title[locale]}</h1>
        <p className="lede mx-auto mt-6 max-w-2xl">{a.excerpt[locale]}</p>
      </header>
      <div className="relative mx-auto aspect-[21/10] max-w-[var(--sp-max)]">
        <Image src={media(a.image, 2200)} alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="container-sp max-w-[44rem] py-20">
        {a.body.map((b, i) => (
          <section key={i} className="mt-10 first:mt-0">
            {b.heading && <h2 className="display-sm mb-4">{b.heading[locale]}</h2>}
            <p className={`leading-[1.9] text-muted ${i === 0 ? "font-display text-[1.45rem] leading-[1.55] text-charcoal first-letter:float-left first-letter:mr-3 first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-forest" : "text-[1.05rem]"}`}>
              {b.text[locale]}
            </p>
          </section>
        ))}
      </div>
      {related.length > 0 && (
        <section className="border-t border-line py-20">
          <div className="container-sp grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <PropertyCard key={p.id} property={p} variant="compact" />)}
          </div>
        </section>
      )}
    </article>
  );
}
