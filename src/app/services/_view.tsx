"use client";

import Link from "next/link";
import { PageHero } from "@/components/editorial/PageHero";
import { NumberedList } from "@/components/editorial/Steps";
import { Eyebrow } from "@/components/ui/Reveal";
import { img } from "@/lib/data/images";
import { usePrefs } from "@/components/providers/PreferencesProvider";


export default function ServicesView() {
  const { t, locale } = usePrefs();
  const es = locale === "es";
  const items = es
    ? [
        { title: "Búsqueda privada de propiedades", text: "Definimos con usted un criterio preciso y buscamos dentro y fuera del mercado, presentando solo lo que merece su tiempo." },
        { title: "Asistencia a compradores internacionales", text: "Coordinamos abogados, notarios, fiscalistas y bancos en cada país, en su idioma." },
        { title: "Asesoramiento en la adquisición", text: "Análisis comparativo, negociación y acompañamiento hasta la firma." },
        { title: "Venta exclusiva de propiedades", text: "Presentación editorial, difusión discreta y acceso a compradores cualificados internacionales." },
        { title: "Búsqueda de inversiones", text: "Activos residenciales y de hospitalidad con potencial de valor a largo plazo." },
        { title: "Asistencia en la reubicación", text: "Colegios, residencia, servicios y la logística de una nueva vida." },
        { title: "Oportunidades fuera de mercado", text: "Propiedades que nunca se publican, compartidas bajo confidencialidad." },
      ]
    : [
        { title: "Private property search", text: "We define a precise brief together and search on and off market, presenting only what deserves your time." },
        { title: "International buyer assistance", text: "We coordinate lawyers, notaries, tax advisers and banks in each country, in your language." },
        { title: "Property acquisition advisory", text: "Comparative analysis, negotiation and guidance through to completion." },
        { title: "Exclusive property sales", text: "Editorial presentation, discreet marketing and access to qualified international buyers." },
        { title: "Investment property sourcing", text: "Residential and hospitality assets with long-term value potential." },
        { title: "Relocation assistance", text: "Schools, residency, services and the logistics of a new life." },
        { title: "Off-market opportunities", text: "Properties that are never published, shared under confidentiality." },
      ];
  return (
    <>
      <PageHero image={img.livingPanorama} eyebrow={t.nav.services} title={t.home.servicesTitle} lede={t.home.servicesLede} />
      <section className="section-sp">
        <div className="container-sp">
          <Eyebrow>{es ? "Servicios" : "Services"}</Eyebrow>
          <div className="mt-12"><NumberedList items={items} /></div>
          <div className="mt-20 flex justify-center"><Link href="/contact?topic=advisor" className="btn btn-primary">{t.home.speak}</Link></div>
        </div>
      </section>
    </>
  );
}
