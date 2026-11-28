"use client";

import { useSearchParams } from "next/navigation";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { PlainHeader } from "@/components/editorial/PageHero";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getAdvisors } from "@/lib/repository";


export default function ContactView() {
  const { t, locale } = usePrefs();
  const topic = useSearchParams().get("topic") ?? undefined;
  const es = locale === "es";
  const preset =
    topic === "off-market" ? (es ? "Me interesan oportunidades fuera de mercado." : "I am interested in off-market opportunities.") : undefined;
  return (
    <>
      <PlainHeader
        eyebrow={t.nav.consultation}
        title={es ? "Una conversación, en privado." : "A conversation, in private."}
        lede={es ? "Cuéntenos qué busca. Un asesor senior le responderá personalmente." : "Tell us what you are looking for. A senior advisor will respond personally."}
      />
      <div className="container-sp grid gap-16 pb-32 lg:grid-cols-12">
        <div className="border border-line bg-paper p-8 md:p-12 lg:col-span-7">
          <InquiryForm kind="contact" defaultMessage={preset} />
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          {getAdvisors().map((a) => (
            <div key={a.id} className="border-t border-line pt-6">
              <p className="eyebrow text-champagne">{a.office}</p>
              <p className="mt-3 font-display text-[1.5rem]">{a.name}</p>
              <p className="text-sm text-muted">{a.role[locale]}</p>
              <p className="mt-3 text-sm"><a href={`tel:${a.phone.replace(/\s/g, "")}`} className="link-underline">{a.phone}</a></p>
              <p className="text-sm"><a href={`mailto:${a.email}`} className="link-underline">{a.email}</a></p>
            </div>
          ))}
          <p className="text-xs text-subtle">{es ? "Datos de contacto de demostración." : "Demonstration contact details."}</p>
        </aside>
      </div>
    </>
  );
}
