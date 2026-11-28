"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/editorial/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/data/images";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getCollections, getPropertiesByCollection } from "@/lib/repository";


export default function CollectionsView() {
  const { t, locale } = usePrefs();
  return (
    <>
      <PageHero image={img.infinityDusk} eyebrow={t.home.collectionEyebrow} title={t.home.collectionTitle} height="min-h-[62svh]" />
      <div className="container-sp grid gap-x-8 gap-y-16 py-24 sm:grid-cols-2 lg:grid-cols-4">
        {getCollections().map((c, i) => (
          <Reveal key={c.slug} delay={(i % 4) * 0.06}>
            <Link href={`/collections/${c.slug}`} className="group block">
              <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-sand">
                <Image src={media(c.image, 800)} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
              </div>
              <p className="eyebrow mt-5 text-subtle">{getPropertiesByCollection(c.slug).length} {locale === "es" ? "residencias" : "residences"}</p>
              <h2 className="mt-2 font-display text-[1.8rem] leading-tight group-hover:text-forest">{c.name[locale]}</h2>
              <p className="mt-2 text-sm text-muted">{c.description[locale]}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
