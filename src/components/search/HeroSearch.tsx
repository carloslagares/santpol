"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import type { PropertyType } from "@/lib/types";

const PRICE_BANDS = [
  { v: "", sale: [0, 0], rent: [0, 0] },
  { v: "1", sale: [0, 2000000], rent: [0, 10000] },
  { v: "2", sale: [2000000, 5000000], rent: [10000, 20000] },
  { v: "3", sale: [5000000, 0], rent: [20000, 0] },
];

export function HeroSearch() {
  const { t, locale } = usePrefs();
  const router = useRouter();
  const [tx, setTx] = useState<"sale" | "rent">("sale");
  const [dest, setDest] = useState("");
  const [type, setType] = useState("");
  const [band, setBand] = useState("");

  const bandLabel = (v: string) => {
    const b = PRICE_BANDS.find((x) => x.v === v)!;
    const [min, max] = b[tx];
    const fmt = (n: number) => (tx === "sale" ? `€${n / 1_000_000}M` : `€${n / 1000}k`);
    if (!v) return t.search.anyPrice;
    if (!min) return `< ${fmt(max)}`;
    if (!max) return `> ${fmt(min)}`;
    return `${fmt(min)} – ${fmt(max)}`;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (dest) params.set("destination", dest);
    if (type) params.set("type", type);
    const b = PRICE_BANDS.find((x) => x.v === band);
    if (b && band) {
      const [min, max] = b[tx];
      if (min) params.set("min", String(min));
      if (max) params.set("max", String(max));
    }
    router.push(`/${tx === "sale" ? "buy" : "rent"}${params.size ? `?${params}` : ""}`);
  };

  const types: PropertyType[] = ["villa", "estate", "beachfront-estate", "golf-residence", "penthouse", "apartment", "townhouse"];
  const field = "w-full appearance-none bg-transparent py-1 text-[0.95rem] text-ivory focus:outline-none [&>option]:text-charcoal";

  return (
    <form
      onSubmit={submit}
      className="grid w-full grid-cols-2 border border-ivory/25 bg-forest/35 text-ivory backdrop-blur-md md:grid-cols-[auto_1fr_1fr_1fr_auto]"
      aria-label={t.search.search}
    >
      <div className="col-span-2 flex border-b border-ivory/20 md:col-span-1 md:border-b-0 md:border-r" role="radiogroup" aria-label="Buy or rent">
        {(["sale", "rent"] as const).map((v) => (
          <button
            key={v}
            type="button"
            role="radio"
            aria-checked={tx === v}
            onClick={() => setTx(v)}
            className={`flex-1 px-6 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] transition-colors md:py-0 ${
              tx === v ? "bg-ivory text-forest" : "text-ivory/70 hover:text-ivory"
            }`}
          >
            {v === "sale" ? t.search.buy : t.search.rent}
          </button>
        ))}
      </div>
      <label className="border-b border-r border-ivory/20 px-5 py-3.5 md:border-b-0">
        <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/60">{t.search.destination}</span>
        <select className={field} value={dest} onChange={(e) => setDest(e.target.value)}>
          <option value="">{t.search.anyDestination}</option>
          <option value="dominican-republic">{locale === "es" ? "República Dominicana" : "Dominican Republic"}</option>
          <option value="barcelona">Barcelona</option>
          <option value="madrid">Madrid</option>
        </select>
      </label>
      <label className="border-b border-ivory/20 px-5 py-3.5 md:border-b-0 md:border-r">
        <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/60">{t.search.type}</span>
        <select className={field} value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">{t.search.anyType}</option>
          {types.map((ty) => (
            <option key={ty} value={ty}>
              {t.types[ty]}
            </option>
          ))}
        </select>
      </label>
      <label className="col-span-2 border-b border-ivory/20 px-5 py-3.5 md:col-span-1 md:border-b-0 md:border-r">
        <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-ivory/60">{t.search.price}</span>
        <select className={field} value={band} onChange={(e) => setBand(e.target.value)}>
          {PRICE_BANDS.map((b) => (
            <option key={b.v} value={b.v}>
              {bandLabel(b.v)}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="col-span-2 flex items-center justify-center gap-3 bg-ivory px-8 py-4 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-forest transition-colors hover:bg-paper md:col-span-1"
      >
        {t.search.search} <ArrowRight size={14} strokeWidth={1.5} />
      </button>
    </form>
  );
}
