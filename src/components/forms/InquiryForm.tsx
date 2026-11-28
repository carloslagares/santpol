"use client";

import { Info } from "lucide-react";
import { useId, useState } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";

const DIAL_CODES = [
  ["+34", "ES +34"],
  ["+1", "US/CA/DO +1"],
  ["+44", "UK +44"],
  ["+33", "FR +33"],
  ["+49", "DE +49"],
  ["+39", "IT +39"],
  ["+41", "CH +41"],
  ["+52", "MX +52"],
  ["+57", "CO +57"],
  ["+971", "AE +971"],
] as const;

type Kind = "viewing" | "info" | "contact" | "sell";

/**
 * Inquiry form with client-side validation.
 * There is no backend: on a valid submission we show an explicit
 * demonstration notice and never claim the enquiry was delivered.
 * To connect a CRM, replace `handleValid` with a call to an API route.
 */
export function InquiryForm({
  kind = "info",
  propertyTitle,
  compact = false,
  tone = "light",
  defaultMessage,
}: {
  kind?: Kind;
  propertyTitle?: string;
  compact?: boolean;
  tone?: "light" | "dark";
  defaultMessage?: string;
}) {
  const { t, locale } = usePrefs();
  const uid = useId();
  const [values, setValues] = useState({ name: "", email: "", dial: "+34", phone: "", date: "", message: defaultMessage ?? "", consent: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof typeof values, v: string | boolean) => {
    setValues((s) => ({ ...s, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
    setSubmitted(false);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!values.name.trim()) e.name = t.forms.required;
    if (!values.email.trim()) e.email = t.forms.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) e.email = t.forms.invalidEmail;
    const digits = values.phone.replace(/[\s().-]/g, "");
    if (digits && !/^\d{6,14}$/.test(digits)) e.phone = t.forms.invalidPhone;
    if (!values.consent) e.consent = t.forms.required;
    return e;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setSubmitted(true);
  };

  const dark = tone === "dark";
  const label = `field-label ${dark ? "!text-ivory/55" : ""}`;
  const field = `field ${dark ? "!border-ivory/30 focus:!border-ivory" : ""}`;
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${uid}-${k}-err`} className={`mt-1.5 text-xs ${dark ? "text-[#e9b8ae]" : "text-danger"}`}>
        {errors[k]}
      </p>
    ) : null;
  const a = (k: string) => ({ id: `${uid}-${k}`, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${uid}-${k}-err` : undefined });

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-6">
      <div className={`grid gap-6 ${compact ? "" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${uid}-name`} className={label}>
            {t.forms.name} *
          </label>
          <input className={field} autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} {...a("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={label}>
            {t.forms.email} *
          </label>
          <input className={field} type="email" autoComplete="email" value={values.email} onChange={(e) => set("email", e.target.value)} {...a("email")} />
          {err("email")}
        </div>
      </div>
      <div className={`grid gap-6 ${compact ? "" : "md:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${uid}-phone`} className={label}>
            {t.forms.phone}
          </label>
          <div className="flex gap-3">
            <select aria-label={t.forms.country} className={`${field} !w-[7.5rem] shrink-0`} value={values.dial} onChange={(e) => set("dial", e.target.value)}>
              {DIAL_CODES.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
            <input className={field} type="tel" autoComplete="tel-national" inputMode="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)} {...a("phone")} />
          </div>
          {err("phone")}
        </div>
        {kind === "viewing" && (
          <div>
            <label htmlFor={`${uid}-date`} className={label}>
              {t.forms.preferredDate}
            </label>
            <input className={field} type="date" value={values.date} onChange={(e) => set("date", e.target.value)} id={`${uid}-date`} />
          </div>
        )}
      </div>
      <div>
        <label htmlFor={`${uid}-message`} className={label}>
          {t.forms.message}
        </label>
        <textarea
          className={`${field} min-h-[96px] resize-y`}
          value={values.message}
          placeholder={propertyTitle ? (locale === "es" ? `Consulta sobre ${propertyTitle}` : `Regarding ${propertyTitle}`) : ""}
          onChange={(e) => set("message", e.target.value)}
          id={`${uid}-message`}
        />
      </div>
      <div>
        <label className={`flex items-start gap-3 text-[0.8rem] leading-snug ${dark ? "text-ivory/75" : "text-muted"}`}>
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--sp-forest)]"
            {...a("consent")}
          />
          <span>{t.forms.consent}</span>
        </label>
        {err("consent")}
      </div>
      <button type="submit" className={`btn w-full ${dark ? "btn-light" : "btn-primary"}`}>
        {kind === "viewing" ? t.property.requestViewing : kind === "info" ? t.property.requestInfo : t.forms.send}
      </button>
      <div role="status" aria-live="polite">
        {submitted ? (
          <div className={`flex gap-3 border p-4 text-[0.8rem] leading-relaxed ${dark ? "border-ivory/30 text-ivory/85" : "border-champagne bg-paper text-charcoal"}`}>
            <Info size={16} strokeWidth={1.4} className="mt-0.5 shrink-0 text-champagne" />
            <div>
              <p className="font-semibold">{t.forms.demoTitle}</p>
              <p className="mt-1">{t.forms.demoBody}</p>
            </div>
          </div>
        ) : (
          <p className={`text-[0.7rem] ${dark ? "text-ivory/45" : "text-subtle"}`}>{t.forms.demoBanner}</p>
        )}
      </div>
    </form>
  );
}
