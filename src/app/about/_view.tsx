"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/editorial/PageHero";
import { Monogram } from "@/components/layout/Wordmark";
import { Eyebrow, Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/data/images";
import { media } from "@/lib/media";
import { usePrefs } from "@/components/providers/PreferencesProvider";


export default function AboutView() {
  const { t, locale } = usePrefs();
  const es = locale === "es";
  const values = es
    ? [["Discreción", "Lo que se comparte con nosotros permanece con nosotros."], ["Criterio", "Preferimos presentar menos, y mejor."], ["Perspectiva internacional", "Tres mercados, una misma forma de trabajar."], ["Aprecio por la arquitectura", "Una casa es, ante todo, una obra."]]
    : [["Discretion", "What is shared with us stays with us."], ["Judgement", "We would rather present less, and better."], ["International perspective", "Three markets, one way of working."], ["Architectural appreciation", "A house is, first of all, a work."]];
  return (
    <>
      <PageHero image={img.whiteVillaSunset} eyebrow={t.nav.about} title={es ? "Más allá del inmobiliario." : "Beyond real estate."} />
      <section className="section-sp">
        <div className="container-sp grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <Eyebrow>SANTPOL</Eyebrow>
            <p className="mt-8 font-display text-[1.9rem] leading-[1.3]">
              {es
                ? "SANTPOL es una consultora inmobiliaria boutique internacional dedicada a residencias excepcionales en la República Dominicana, Barcelona y Madrid."
                : "SANTPOL is an international boutique brokerage devoted to exceptional residences in the Dominican Republic, Barcelona and Madrid."}
            </p>
            <p className="lede mt-8">
              {es
                ? "Trabajamos con un número reducido de clientes —familias, inversores y compradores internacionales— y acompañamos cada operación de forma personal, del primer encuentro a la entrega de llaves."
                : "We work with a small number of clients — families, investors and international buyers — and accompany each transaction personally, from the first meeting to the handing over of keys."}
            </p>
            <Monogram className="mt-12 text-champagne" size={56} />
          </Reveal>
          <Reveal className="relative aspect-[4/5] md:col-span-5 md:col-start-8" delay={0.1}>
            <Image src={media(img.livingArches, 1200)} alt="" fill sizes="40vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="border-t border-line pb-32 pt-20">
        <div className="container-sp grid gap-10 md:grid-cols-4">
          {values.map(([h, p]) => (
            <div key={h}>
              <h2 className="font-display text-[1.6rem]">{h}</h2>
              <p className="mt-3 text-muted">{p}</p>
            </div>
          ))}
        </div>
        <div className="container-sp mt-20"><Link href="/contact" className="btn btn-primary">{t.nav.consultation}</Link></div>
      </section>
    </>
  );
}
