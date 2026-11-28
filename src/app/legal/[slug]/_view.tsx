"use client";

import { notFound } from "next/navigation";
import { PlainHeader } from "@/components/editorial/PageHero";
import { usePrefs } from "@/components/providers/PreferencesProvider";

const PAGES = { privacy: "privacy", notice: "legal", cookies: "cookies" } as const;

export default function LegalView({ slug: rawSlug }: { slug: string }) {
  const slug = rawSlug as keyof typeof PAGES;
  if (!PAGES[slug]) notFound();
  const { t, locale } = usePrefs();
  const title = slug === "privacy" ? t.footer.privacy : slug === "notice" ? t.footer.legal : t.footer.cookies;
  return (
    <>
      <PlainHeader eyebrow="SANTPOL" title={title} />
      <div className="container-sp max-w-3xl pb-32 text-muted">
        <p>{locale === "es" ? "Texto legal provisional. Este contenido debe ser redactado y revisado por asesores legales antes de cualquier lanzamiento público." : "Placeholder legal text. This content must be drafted and reviewed by legal counsel before any public launch."}</p>
        <p className="mt-4">{locale === "es" ? "Esta prueba de concepto almacena únicamente preferencias (idioma, moneda, unidades) en cookies y las propiedades guardadas en el almacenamiento local de su navegador." : "This proof of concept only stores preferences (language, currency, units) in cookies and saved properties in your browser's local storage."}</p>
      </div>
    </>
  );
}
