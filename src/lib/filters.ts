import { USD_PER_EUR } from "./format";
import type { Property, PropertyFilters } from "./types";

const toEur = (p: Property) => (p.currency === "EUR" ? p.price : p.price / USD_PER_EUR);

/**
 * Filtering runs on plain objects so it works identically on the server and
 * client. Price bounds are expressed in EUR.
 */
export function filterProperties(list: Property[], f: PropertyFilters): Property[] {
  const q = f.q?.trim().toLowerCase();
  const out = list.filter((p) => {
    if (f.transaction && p.transaction !== f.transaction) return false;
    if (f.destination && p.destination !== f.destination) return false;
    if (f.city && p.city !== f.city) return false;
    if (f.neighborhood && p.neighborhood !== f.neighborhood) return false;
    if (f.types?.length && !f.types.includes(p.type)) return false;
    if (f.collection && !p.collections.includes(f.collection)) return false;
    if (f.minPrice || f.maxPrice) {
      if (p.priceOnRequest) return false;
      const eur = toEur(p);
      if (f.minPrice && eur < f.minPrice) return false;
      if (f.maxPrice && eur > f.maxPrice) return false;
    }
    if (f.minBeds && (p.bedrooms ?? 0) < f.minBeds) return false;
    if (f.minBaths && (p.bathrooms ?? 0) < f.minBaths) return false;
    if (f.minBuilt && (p.builtArea ?? 0) < f.minBuilt) return false;
    if (f.minPlot && (p.plotArea ?? 0) < f.minPlot) return false;
    if (f.amenities?.length && !f.amenities.every((a) => p.amenities.includes(a))) return false;
    if (q) {
      const hay = [p.title, p.city, p.neighborhood, p.tagline.en, p.tagline.es, p.id].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const priceKey = (p: Property) => (p.priceOnRequest ? Number.POSITIVE_INFINITY : toEur(p));
  switch (f.sort) {
    case "price-asc":
      return out.sort((a, b) => priceKey(a) - priceKey(b));
    case "price-desc":
      return out.sort((a, b) => {
        const pa = a.priceOnRequest ? -1 : toEur(a);
        const pb = b.priceOnRequest ? -1 : toEur(b);
        return pb - pa;
      });
    case "newest":
      return out.sort((a, b) => b.listedAt.localeCompare(a.listedAt));
    default:
      return out.sort((a, b) => Number(b.featured) - Number(a.featured) || b.listedAt.localeCompare(a.listedAt));
  }
}

