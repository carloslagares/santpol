"use client";

import Image from "next/image";
import Link from "next/link";
import { PlainHeader } from "@/components/editorial/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate } from "@/lib/format";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getArticles } from "@/lib/repository";


export default function JournalView() {
  const { t, locale } = usePrefs();
  const [lead, ...rest] = getArticles();
  return (
    <>
      <PlainHeader eyebrow={t.home.journalEyebrow} title={t.home.journalTitle} />
      <div className="container-sp pb-32">
        <Link href={`/journal/${lead.slug}`} className="group grid gap-10 border-t border-line pt-12 md:grid-cols-12">
          <div className="img-zoom relative aspect-[16/10] overflow-hidden md:col-span-7">
            <Image src={media(lead.image, 1600)} alt="" fill priority sizes="60vw" className="object-cover" />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <p className="eyebrow text-champagne">{lead.category[locale]} · {lead.readingMinutes} {t.common.minutes}</p>
            <h2 className="display-md mt-4 group-hover:text-forest">{lead.title[locale]}</h2>
            <p className="mt-5 text-muted">{lead.excerpt[locale]}</p>
          </div>
        </Link>
        <div className="mt-24 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.06}>
              <Link href={`/journal/${a.slug}`} className="group block">
                <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-sand">
                  <Image src={media(a.image, 800)} alt="" fill sizes="25vw" className="object-cover" />
                </div>
                <p className="eyebrow mt-5 text-champagne">{a.category[locale]} · {formatDate(a.publishedAt, locale)}</p>
                <h3 className="mt-3 font-display text-[1.5rem] leading-tight group-hover:text-forest">{a.title[locale]}</h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
