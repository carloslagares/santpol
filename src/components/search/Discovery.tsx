"use client";

import { LayoutGrid, Map as MapIcon, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DemoMap } from "@/components/map/DemoMap";
import { toPin } from "@/components/map/pins";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { PropertyCard } from "@/components/property/PropertyCard";
import { convertPrice } from "@/lib/format";
import { filterProperties } from "@/lib/filters";
import type { Amenity, DestinationSlug, Property, PropertyFilters, PropertyType, TransactionType } from "@/lib/types";

const AMENITIES: Amenity[] = ["pool", "beachfront", "ocean-views", "golf-views", "gated", "garden", "large-plot", "rooftop", "gym", "spa", "concierge", "elevator", "smart-home", "staff-quarters", "garage", "security"];
const TYPES: PropertyType[] = ["villa", "estate", "beachfront-estate", "golf-residence", "penthouse", "apartment", "townhouse"];
const SALE_PRICES = [500000, 1000000, 1500000, 2000000, 3000000, 5000000, 7500000, 10000000, 15000000, 20000000];
const RENT_PRICES = [5000, 7500, 10000, 15000, 20000, 30000];
const AREAS = [100, 150, 200, 300, 500, 750, 1000];
const PLOTS = [500, 1000, 2000, 5000, 10000];

function parse(sp: URLSearchParams, transaction?: TransactionType): PropertyFilters {
  const num = (k: string) => (sp.get(k) ? Number(sp.get(k)) : undefined);
  const list = <T,>(k: string) => (sp.get(k) ? (sp.get(k)!.split(",") as T[]) : undefined);
  return {
    transaction,
    q: sp.get("q") ?? undefined,
    destination: (sp.get("destination") as DestinationSlug) ?? undefined,
    city: sp.get("city") ?? undefined,
    neighborhood: sp.get("neighborhood") ?? undefined,
    types: list<PropertyType>("type"),
    minPrice: num("min"),
    maxPrice: num("max"),
    minBeds: num("beds"),
    minBaths: num("baths"),
    minBuilt: num("built"),
    minPlot: num("plot"),
    amenities: list<Amenity>("amenities"),
    sort: (sp.get("sort") as PropertyFilters["sort"]) ?? "featured",
  };
}

function serialize(f: PropertyFilters, view: string) {
  const p = new URLSearchParams();
  const set = (k: string, v: unknown) => {
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) return;
    p.set(k, Array.isArray(v) ? v.join(",") : String(v));
  };
  set("q", f.q);
  set("destination", f.destination);
  set("city", f.city);
  set("neighborhood", f.neighborhood);
  set("type", f.types);
  set("min", f.minPrice);
  set("max", f.maxPrice);
  set("beds", f.minBeds);
  set("baths", f.minBaths);
  set("built", f.minBuilt);
  set("plot", f.minPlot);
  set("amenities", f.amenities);
  if (f.sort && f.sort !== "featured") set("sort", f.sort);
  if (view !== "grid") set("view", view);
  return p.toString();
}

export function Discovery({
  properties,
  transaction,
  locationTree,
}: {
  properties: Property[];
  transaction: TransactionType;
  locationTree: Record<string, Record<string, string[]>>;
}) {
  const { t, locale, currency } = usePrefs();
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [filters, setFilters] = useState<PropertyFilters>(() => parse(new URLSearchParams(sp.toString()), transaction));
  const [view, setView] = useState<"grid" | "map">(sp.get("view") === "map" ? "map" : "grid");
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const qs = serialize(filters, view);
    router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  }, [filters, view, pathname, router]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const results = useMemo(() => filterProperties(properties, filters), [properties, filters]);
  const update = (patch: Partial<PropertyFilters>) => setFilters((f) => ({ ...f, ...patch }));
  const toggleIn = <T,>(arr: T[] | undefined, v: T) => (arr?.includes(v) ? arr.filter((x) => x !== v) : [...(arr ?? []), v]);

  const prices = transaction === "sale" ? SALE_PRICES : RENT_PRICES;
  const money = (eur: number) =>
    new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB", { style: "currency", currency, maximumFractionDigits: 0, notation: eur >= 1e6 ? "compact" : "standard" }).format(
      convertPrice(eur, "EUR", currency),
    );

  const activeCount =
    [filters.destination, filters.city, filters.neighborhood, filters.minPrice, filters.maxPrice, filters.minBeds, filters.minBaths, filters.minBuilt, filters.minPlot].filter(Boolean).length +
    (filters.types?.length ?? 0) +
    (filters.amenities?.length ?? 0);

  const cities = filters.destination ? Object.keys(locationTree[filters.destination] ?? {}) : [];
  const hoods = filters.destination && filters.city ? locationTree[filters.destination]?.[filters.city] ?? [] : [];
  const destLabel: Record<string, string> = { "dominican-republic": locale === "es" ? "República Dominicana" : "Dominican Republic", barcelona: "Barcelona", madrid: "Madrid" };

  const pins = useMemo(
    () =>
      results.map((p) =>
        toPin(
          p,
          p.priceOnRequest || !p.price
            ? "POA"
            : new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1, style: "currency", currency }).format(convertPrice(p.price, p.currency, currency)),
        ),
      ),
    [results, currency],
  );

  const panel = (
    <div className="space-y-9">
      <Group label={t.listing.country}>
        <div className="flex flex-wrap gap-2">
          <Chip on={!filters.destination} onClick={() => update({ destination: undefined, city: undefined, neighborhood: undefined })}>
            {t.common.all}
          </Chip>
          {Object.keys(locationTree).map((d) => (
            <Chip key={d} on={filters.destination === d} onClick={() => update({ destination: d as DestinationSlug, city: undefined, neighborhood: undefined })}>
              {destLabel[d]}
            </Chip>
          ))}
        </div>
      </Group>
      {cities.length > 0 && (
        <div className="grid grid-cols-2 gap-6">
          <label>
            <span className="field-label">{t.listing.city}</span>
            <select className="field" value={filters.city ?? ""} onChange={(e) => update({ city: e.target.value || undefined, neighborhood: undefined })}>
              <option value="">{t.listing.any}</option>
              {cities.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="field-label">{t.listing.neighborhood}</span>
            <select className="field" disabled={!hoods.length} value={filters.neighborhood ?? ""} onChange={(e) => update({ neighborhood: e.target.value || undefined })}>
              <option value="">{t.listing.any}</option>
              {hoods.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
      )}
      <Group label={t.listing.propertyType}>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((ty) => (
            <Chip key={ty} on={!!filters.types?.includes(ty)} onClick={() => update({ types: toggleIn(filters.types, ty) })}>
              {t.types[ty]}
            </Chip>
          ))}
        </div>
      </Group>
      <div>
        <div className="grid grid-cols-2 gap-6">
          <label>
            <span className="field-label">{t.listing.minPrice}</span>
            <select className="field" value={filters.minPrice ?? ""} onChange={(e) => update({ minPrice: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">{t.listing.any}</option>
              {prices.map((p) => (
                <option key={p} value={p}>
                  {money(p)}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="field-label">{t.listing.maxPrice}</span>
            <select className="field" value={filters.maxPrice ?? ""} onChange={(e) => update({ maxPrice: e.target.value ? Number(e.target.value) : undefined })}>
              <option value="">{t.listing.any}</option>
              {prices.map((p) => (
                <option key={p} value={p}>
                  {money(p)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p className="mt-2 text-[0.7rem] text-subtle">{t.listing.priceNote}</p>
      </div>
      <Group label={t.listing.bedrooms}>
        <Steps value={filters.minBeds} onChange={(v) => update({ minBeds: v })} any={t.listing.any} />
      </Group>
      <Group label={t.listing.bathrooms}>
        <Steps value={filters.minBaths} onChange={(v) => update({ minBaths: v })} any={t.listing.any} />
      </Group>
      <div className="grid grid-cols-2 gap-6">
        <label>
          <span className="field-label">{t.listing.built}</span>
          <select className="field" value={filters.minBuilt ?? ""} onChange={(e) => update({ minBuilt: e.target.value ? Number(e.target.value) : undefined })}>
            <option value="">{t.listing.any}</option>
            {AREAS.map((a) => (
              <option key={a} value={a}>
                {a} m²
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="field-label">{t.listing.plot}</span>
          <select className="field" value={filters.minPlot ?? ""} onChange={(e) => update({ minPlot: e.target.value ? Number(e.target.value) : undefined })}>
            <option value="">{t.listing.any}</option>
            {PLOTS.map((a) => (
              <option key={a} value={a}>
                {a.toLocaleString(locale)} m²
              </option>
            ))}
          </select>
        </label>
      </div>
      <Group label={t.listing.amenities}>
        <div className="flex flex-wrap gap-2">
          {AMENITIES.map((a) => (
            <Chip key={a} on={!!filters.amenities?.includes(a)} onClick={() => update({ amenities: toggleIn(filters.amenities, a) })}>
              {t.amenities[a]}
            </Chip>
          ))}
        </div>
      </Group>
    </div>
  );

  const clear = () => setFilters({ transaction, sort: filters.sort, q: undefined });

  return (
    <div>
      {/* Toolbar */}
      <div className="sticky top-[var(--sp-header-h)] z-30 border-y border-line bg-ivory/95 backdrop-blur-md">
        <div className="container-sp flex h-16 items-center gap-4">
          <label className="flex min-w-0 flex-1 items-center gap-3">
            <Search size={16} strokeWidth={1.3} className="shrink-0 text-subtle" />
            <span className="sr-only">{t.search.keyword}</span>
            <input
              value={filters.q ?? ""}
              onChange={(e) => update({ q: e.target.value || undefined })}
              placeholder={t.search.keyword}
              className="w-full min-w-0 bg-transparent text-sm placeholder:text-subtle focus:outline-none"
            />
          </label>
          <button onClick={() => setDrawer(true)} className="flex shrink-0 items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em]">
            <SlidersHorizontal size={15} strokeWidth={1.3} />
            <span className="hidden sm:inline">{t.listing.filters}</span>
            {activeCount > 0 && <span className="flex h-5 min-w-5 items-center justify-center bg-forest px-1 text-[10px] text-ivory">{activeCount}</span>}
          </button>
          <span className="h-5 w-px bg-line" />
          <label className="hidden shrink-0 items-center gap-2 md:flex">
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-subtle">{t.listing.sort}</span>
            <select
              value={filters.sort}
              onChange={(e) => update({ sort: e.target.value as PropertyFilters["sort"] })}
              className="bg-transparent text-sm focus:outline-none"
            >
              <option value="featured">{t.listing.sortFeatured}</option>
              <option value="newest">{t.listing.sortNewest}</option>
              <option value="price-asc">{t.listing.sortPriceAsc}</option>
              <option value="price-desc">{t.listing.sortPriceDesc}</option>
            </select>
          </label>
          <div className="flex shrink-0 border border-line-strong" role="group" aria-label="View">
            {(
              [
                ["grid", LayoutGrid, t.listing.grid],
                ["map", MapIcon, t.listing.map],
              ] as const
            ).map(([v, Icon, label]) => (
              <button
                key={v}
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`flex h-9 items-center gap-2 px-3 text-[0.65rem] font-semibold uppercase tracking-[0.16em] ${view === v ? "bg-forest text-ivory" : "text-charcoal"}`}
              >
                <Icon size={14} strokeWidth={1.3} />
                <span className="hidden lg:inline">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container-sp py-8">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted" aria-live="polite">
            {t.listing.results(results.length)}
          </p>
          {activeCount > 0 && (
            <button onClick={clear} className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest underline-offset-4 hover:underline">
              {t.listing.clear}
            </button>
          )}
        </div>
        <label className="mt-4 flex items-center gap-2 md:hidden">
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-subtle">{t.listing.sort}</span>
          <select value={filters.sort} onChange={(e) => update({ sort: e.target.value as PropertyFilters["sort"] })} className="bg-transparent text-sm">
            <option value="featured">{t.listing.sortFeatured}</option>
            <option value="newest">{t.listing.sortNewest}</option>
            <option value="price-asc">{t.listing.sortPriceAsc}</option>
            <option value="price-desc">{t.listing.sortPriceDesc}</option>
          </select>
        </label>
      </div>

      {results.length === 0 ? (
        <div className="container-sp pb-32 pt-10 text-center">
          <p className="font-display text-3xl">{t.listing.noResults}</p>
          <p className="mx-auto mt-4 max-w-md text-muted">{t.listing.noResultsHint}</p>
          <div className="mt-10 flex justify-center gap-3">
            <button onClick={clear} className="btn btn-outline">
              {t.listing.clear}
            </button>
            <Link href="/contact?topic=off-market" className="btn btn-primary">
              {t.home.speak}
            </Link>
          </div>
        </div>
      ) : view === "grid" ? (
        <div className="container-sp grid gap-x-8 gap-y-16 pb-32 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((p, i) => (
            <PropertyCard key={p.id} property={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="sticky top-[calc(var(--sp-header-h)+4rem)] h-[55vh] border-y border-line lg:order-2 lg:h-[calc(100vh-var(--sp-header-h)-4rem)] lg:border-l lg:border-y-0">
            <DemoMap pins={pins} activeId={active} />
          </div>
          <div className="grid gap-x-6 gap-y-12 px-[var(--sp-gutter)] py-10 sm:grid-cols-2 lg:order-1">
            {results.map((p) => (
              <PropertyCard key={p.id} property={p} variant="compact" active={active === p.id} onHover={setActive} />
            ))}
          </div>
        </div>
      )}

      {/* Filter drawer */}
      {drawer && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={t.listing.filters}>
          <button className="absolute inset-0 bg-charcoal/40" aria-label={t.nav.close} onClick={() => setDrawer(false)} />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-ivory shadow-none">
            <div className="flex h-[var(--sp-header-h)] items-center justify-between border-b border-line px-8">
              <p className="font-display text-2xl">{t.listing.filters}</p>
              <button onClick={() => setDrawer(false)} aria-label={t.nav.close}>
                <X size={22} strokeWidth={1.2} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-8">{panel}</div>
            <div className="flex items-center justify-between gap-4 border-t border-line px-8 py-5">
              <button onClick={clear} className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] underline-offset-4 hover:underline">
                {t.listing.clear}
              </button>
              <button onClick={() => setDrawer(false)} className="btn btn-primary">
                {t.listing.apply} ({results.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="mt-3">{children}</div>
    </fieldset>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" className="chip" aria-pressed={on} onClick={onClick}>
      {children}
    </button>
  );
}

function Steps({ value, onChange, any }: { value?: number; onChange: (v?: number) => void; any: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <Chip on={!value} onClick={() => onChange(undefined)}>
        {any}
      </Chip>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <Chip key={n} on={value === n} onClick={() => onChange(n)}>
          {n}+
        </Chip>
      ))}
    </div>
  );
}
