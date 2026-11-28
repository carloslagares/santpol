"use client";

import { InquiryForm } from "@/components/forms/InquiryForm";
import { PageHero } from "@/components/editorial/PageHero";
import { NumberedList } from "@/components/editorial/Steps";
import { Eyebrow } from "@/components/ui/Reveal";
import { img } from "@/lib/data/images";
import { usePrefs } from "@/components/providers/PreferencesProvider";


export default function SellView() {
  const { t, locale } = usePrefs();
  const es = locale === "es";
  const steps = es
    ? [
        { title: "Una conversación privada", text: "Conocemos la propiedad, su historia y sus objetivos: plazos, privacidad y precio." },
        { title: "Valoración y estrategia", text: "Un posicionamiento realista basado en comparables y en el comprador al que se dirige." },
        { title: "Presentación editorial", text: "Fotografía de arquitectura, textos propios y un dossier que hace justicia a la casa." },
        { title: "Difusión discreta", text: "Pública o completamente confidencial, ante compradores cualificados de nuestra red internacional." },
      ]
    : [
        { title: "A private conversation", text: "We learn about the property, its story and your objectives: timing, privacy and price." },
        { title: "Valuation and strategy", text: "Realistic positioning based on comparables and on the buyer it is meant for." },
        { title: "Editorial presentation", text: "Architectural photography, original writing and a dossier that does the house justice." },
        { title: "Discreet marketing", text: "Public or entirely confidential, presented to qualified buyers in our international network." },
      ];
  return (
    <>
      <PageHero image={img.grandManor} eyebrow={t.nav.sell} title={es ? "Su propiedad, presentada como merece." : "Your property, presented as it deserves."} lede={es ? "Representamos un número reducido de propiedades excepcionales, con discreción y una presentación a la altura." : "We represent a small number of exceptional properties, with discretion and a presentation to match."} />
      <section className="section-sp">
        <div className="container-sp">
          <Eyebrow>{es ? "Cómo trabajamos" : "How we work"}</Eyebrow>
          <div className="mt-12"><NumberedList items={steps} /></div>
        </div>
      </section>
      <section className="bg-forest py-24 text-ivory">
        <div className="container-sp grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="display-md">{es ? "Solicitar una valoración privada" : "Request a private valuation"}</h2>
            <p className="mt-5 max-w-sm text-ivory/60">{es ? "Cuéntenos sobre la propiedad. Responderá un asesor senior." : "Tell us about the property. A senior advisor will respond."}</p>
          </div>
          <div className="md:col-span-6 md:col-start-7"><InquiryForm kind="sell" tone="dark" /></div>
        </div>
      </section>
    </>
  );
}
