import type { AreaUnit, Currency, Locale, Property } from "./types";

/** Demonstration conversion rate. Replace with a live FX feed in production. */
export const USD_PER_EUR = 1.087;
const SQFT_PER_SQM = 10.7639;

export function convertPrice(amount: number, from: Currency, to: Currency) {
  if (from === to) return amount;
  return from === "EUR" ? amount * USD_PER_EUR : amount / USD_PER_EUR;
}

export function formatMoney(amount: number, currency: Currency, locale: Locale) {
  return new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(amount / (amount > 100000 ? 1000 : 1)) * (amount > 100000 ? 1000 : 1));
}

export function formatPrice(
  p: Property,
  currency: Currency,
  locale: Locale,
  labels: { onRequest: string; perMonth: string; from: string },
) {
  if (p.priceOnRequest || !p.price) return labels.onRequest;
  const value = formatMoney(convertPrice(p.price, p.currency, currency), currency, locale);
  const prefix = p.priceFrom ? `${labels.from} ` : "";
  return p.transaction === "rent" ? `${prefix}${value} ${labels.perMonth}` : `${prefix}${value}`;
}

/** True when the shown price is a conversion from the listing's own currency. */
export const isConverted = (p: Property, currency: Currency) =>
  !p.priceOnRequest && !!p.price && p.currency !== currency;

export function formatArea(sqm: number | undefined, unit: AreaUnit, locale: Locale) {
  if (!sqm) return "—";
  const v = unit === "sqft" ? sqm * SQFT_PER_SQM : sqm;
  const n = new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB", { maximumFractionDigits: 0 }).format(v);
  return `${n} ${unit === "sqft" ? "sq ft" : "m²"}`;
}

export function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(iso));
}
