"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlainHeader } from "@/components/editorial/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getDestinations, getPropertiesByDestination } from "@/lib/repository";


export default function DestinationsView() {
  const { t, locale } = usePrefs();
  return (
    <>
      <PlainHeader eyebrow={t.nav.destinations} title={t.home.destinationsTitle} />
      <div className="container-sp grid gap-6 pb-32 md:grid-cols-3">
        {getDestinations().map((d, i) => (
          <Reveal key={d.slug} delay={i * 0.08}>
            <Link href={`/destinations/${d.slug}`} className="group block">
              <div className="img-zoom relative aspect-[3/4] overflow-hidden bg-sand">
                <Image src={media(d.heroImage, 1000)} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                  <p className="eyebrow text-ivory/70">{d.kicker[locale]} · {getPropertiesByDestination(d.slug).length}</p>
                  <h2 className="mt-3 font-display text-[2.4rem] leading-none">{d.name[locale]}</h2>
                </div>
              </div>
              <p className="mt-5 text-muted">{d.intro[locale]}</p>
              <span className="link-arrow mt-5 text-forest">{t.home.discover} <ArrowRight size={14} strokeWidth={1.4} /></span>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
