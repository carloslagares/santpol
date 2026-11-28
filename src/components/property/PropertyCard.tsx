"use client";

import { Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { formatArea, formatPrice } from "@/lib/format";
import { media } from "@/lib/media";
import type { Property } from "@/lib/types";

export function FavoriteButton({ id, className = "", tone = "light" }: { id: string; className?: string; tone?: "light" | "dark" }) {
  const { isFavorite, toggleFavorite, t } = usePrefs();
  const on = isFavorite(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
      }}
      aria-pressed={on}
      aria-label={on ? t.property.saved : t.property.save}
      className={`flex h-10 w-10 items-center justify-center backdrop-blur-sm transition-colors ${
        tone === "light" ? "bg-ivory/85 text-forest hover:bg-ivory" : "border border-line-strong text-forest hover:border-forest"
      } ${className}`}
    >
      <Heart size={16} strokeWidth={1.4} className={on ? "fill-champagne text-champagne" : ""} />
    </button>
  );
}

export function usePrice() {
  const { t, currency, locale } = usePrefs();
  return (p: Property) =>
    formatPrice(p, currency, locale, { onRequest: t.property.priceOnRequest, perMonth: t.property.perMonth, from: t.property.from });
}

export function PropertyCard({
  property: p,
  variant = "default",
  priority = false,
  active = false,
  onHover,
}: {
  property: Property;
  variant?: "default" | "large" | "compact";
  priority?: boolean;
  active?: boolean;
  onHover?: (id: string | null) => void;
}) {
  const { t, unit, locale } = usePrefs();
  const price = usePrice();
  const cover = p.images.find((i) => !i.confidential) ?? p.images[0];
  const ratio = variant === "large" ? "aspect-[4/5] md:aspect-[5/4]" : variant === "compact" ? "aspect-[4/3]" : "aspect-[4/5]";

  const specs = [
    p.bedrooms ? `${p.bedrooms} ${t.property.beds}` : null,
    p.bathrooms ? `${p.bathrooms} ${t.property.baths}` : null,
    p.builtArea ? formatArea(p.builtArea, unit, locale) : null,
    p.plotArea ? `${formatArea(p.plotArea, unit, locale)} ${locale === "es" ? "parcela" : "plot"}` : null,
  ].filter(Boolean);

  return (
    <article
      className={`group relative ${active ? "outline outline-1 outline-offset-4 outline-champagne" : ""}`}
      onMouseEnter={() => onHover?.(p.id)}
      onMouseLeave={() => onHover?.(null)}
    >
      <Link href={`/properties/${p.slug}`} className="block focus-visible:outline-none">
        <div className={`img-zoom relative overflow-hidden bg-sand ${ratio}`}>
          <Image
            src={media(cover.src, 1200)}
            alt={cover.alt[locale]}
            fill
            priority={priority}
            sizes={variant === "large" ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"}
            className="object-cover"
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {p.confidential && (
              <span className="bg-forest/90 px-2.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory">
                {t.property.confidential}
              </span>
            )}
            {p.status !== "available" && (
              <span className="bg-ivory/90 px-2.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-forest">
                {t.status[p.status]}
              </span>
            )}
          </div>
        </div>
        <div className="pt-5">
          <p className="eyebrow text-subtle">
            {p.neighborhood} · {p.city}
          </p>
          <h3 className={`mt-2 font-display ${variant === "large" ? "text-[2rem]" : "text-[1.6rem]"} leading-[1.1] text-charcoal`}>
            {p.title}
          </h3>
          <p className="mt-3 text-[0.95rem] font-medium tracking-wide text-forest">{price(p)}</p>
          {specs.length > 0 && (
            <p className="mt-2 text-[0.78rem] tracking-wide text-muted">{specs.join("  ·  ")}</p>
          )}
        </div>
      </Link>
      <FavoriteButton id={p.id} className="absolute right-4 top-4" />
    </article>
  );
}
