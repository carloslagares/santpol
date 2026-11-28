/**
 * SANTPOL Private Concierge — brief model, matching and itinerary logic.
 *
 * The visitor describes how they want to live (lifestyle, budget, household,
 * timing). We rank the inventory against that brief, explain each
 * recommendation, and propose a chauffeured discovery journey.
 * Pure functions: the same logic could later run server-side or feed a CRM.
 */
import { USD_PER_EUR } from "./format";
import type { DestinationSlug, Locale, Localized, Property, TransactionType } from "./types";

export type Lifestyle =
  | "sea"
  | "golf"
  | "city"
  | "privacy"
  | "family"
  | "wellness"
  | "architecture"
  | "caribbean";

export type Timing = "now" | "6m" | "12m" | "exploring";
export type Household = "couple" | "family" | "extended" | "investor";

export interface Brief {
  transaction: TransactionType;
  lifestyles: Lifestyle[];
  budget: string; // id of BUDGETS entry
  destinations: DestinationSlug[]; // empty = open to recommendation
  household: Household;
  minBedrooms: number;
  timing: Timing;
}

export const EMPTY_BRIEF: Brief = {
  transaction: "sale",
  lifestyles: [],
  budget: "",
  destinations: [],
  household: "couple",
  minBedrooms: 0,
  timing: "6m",
};

export const LIFESTYLES: { id: Lifestyle; label: Localized; hint: Localized }[] = [
  { id: "sea", label: { en: "The sea, close by", es: "El mar, muy cerca" }, hint: { en: "Beachfront, sea views, a boat at the marina", es: "Primera línea, vistas al mar, un barco en la marina" } },
  { id: "golf", label: { en: "Golf", es: "Golf" }, hint: { en: "On or beside an exceptional course", es: "Sobre o junto a un gran campo" } },
  { id: "city", label: { en: "City life & culture", es: "Ciudad y cultura" }, hint: { en: "Restaurants, galleries, everything on foot", es: "Restaurantes, galerías, todo a pie" } },
  { id: "privacy", label: { en: "Privacy & land", es: "Privacidad y terreno" }, hint: { en: "Gates, gardens, distance from neighbours", es: "Accesos controlados, jardines, distancia" } },
  { id: "family", label: { en: "Family & schools", es: "Familia y colegios" }, hint: { en: "Space, gardens, international schools nearby", es: "Espacio, jardín, colegios internacionales" } },
  { id: "wellness", label: { en: "Wellness", es: "Bienestar" }, hint: { en: "Spa, gym, pool — a slower rhythm", es: "Spa, gimnasio, piscina: otro ritmo" } },
  { id: "architecture", label: { en: "Architecture & design", es: "Arquitectura y diseño" }, hint: { en: "A house that is a work in itself", es: "Una casa que es una obra en sí misma" } },
  { id: "caribbean", label: { en: "Caribbean living", es: "Vida en el Caribe" }, hint: { en: "Warm water, palms, an easier pace", es: "Agua cálida, palmeras, un ritmo más fácil" } },
];

/** Budgets are expressed in EUR. Rentals are monthly. */
export const BUDGETS: Record<TransactionType, { id: string; min: number; max: number; label: Localized }[]> = {
  sale: [
    { id: "s1", min: 1_000_000, max: 2_500_000, label: { en: "€1M – €2.5M", es: "1 – 2,5 M€" } },
    { id: "s2", min: 2_500_000, max: 5_000_000, label: { en: "€2.5M – €5M", es: "2,5 – 5 M€" } },
    { id: "s3", min: 5_000_000, max: 10_000_000, label: { en: "€5M – €10M", es: "5 – 10 M€" } },
    { id: "s4", min: 10_000_000, max: Number.POSITIVE_INFINITY, label: { en: "€10M and above", es: "Más de 10 M€" } },
  ],
  rent: [
    { id: "r1", min: 5_000, max: 10_000, label: { en: "€5k – €10k / month", es: "5.000 – 10.000 € / mes" } },
    { id: "r2", min: 10_000, max: 20_000, label: { en: "€10k – €20k / month", es: "10.000 – 20.000 € / mes" } },
    { id: "r3", min: 20_000, max: Number.POSITIVE_INFINITY, label: { en: "€20k+ / month", es: "Más de 20.000 € / mes" } },
  ],
};

const eur = (p: Property) => (p.currency === "EUR" ? p.price : p.price / USD_PER_EUR);
const L = (en: string, es: string): Localized => ({ en, es });

/** Each lifestyle: how to recognise it in a property, and how to say why. */
const SIGNALS: Record<Lifestyle, { test: (p: Property) => boolean; reason: Localized }> = {
  sea: {
    test: (p) => p.amenities.includes("beachfront") || p.amenities.includes("ocean-views") || p.collections.includes("waterfront-living"),
    reason: L("Lives with the sea — views or direct access", "Vive con el mar: vistas o acceso directo"),
  },
  golf: {
    test: (p) => p.amenities.includes("golf-views") || p.collections.includes("golf-estates") || p.type === "golf-residence",
    reason: L("Set on or beside a golf course", "Junto o sobre un campo de golf"),
  },
  city: {
    test: (p) => p.collections.includes("city-residences"),
    reason: L("At the heart of city life, on foot", "En el corazón de la ciudad, todo a pie"),
  },
  privacy: {
    test: (p) => p.collections.includes("private-estates") || p.amenities.includes("large-plot") || p.amenities.includes("gated"),
    reason: L("Privacy, land and distance from neighbours", "Privacidad, terreno y distancia"),
  },
  family: {
    test: (p) => (p.bedrooms ?? 0) >= 4 && (p.amenities.includes("garden") || p.pointsOfInterest.some((x) => x.kind === "school")),
    reason: L("Space for family life, schools within reach", "Espacio familiar y colegios cerca"),
  },
  wellness: {
    test: (p) => p.amenities.includes("spa") || p.amenities.includes("gym"),
    reason: L("Spa, gym or wellness space at home", "Spa, gimnasio o zona de bienestar en casa"),
  },
  architecture: {
    test: (p) => p.collections.includes("architectural-masterpieces"),
    reason: L("Architecture worth living in", "Una arquitectura que merece ser vivida"),
  },
  caribbean: {
    test: (p) => p.destination === "dominican-republic",
    reason: L("Caribbean light and pace", "La luz y el ritmo del Caribe"),
  },
};

export interface Match {
  property: Property;
  score: number;
  fit: number; // 0–100, for display
  reasons: Localized[];
}

export function matchProperties(all: Property[], brief: Brief): Match[] {
  const budget = BUDGETS[brief.transaction].find((b) => b.id === brief.budget);
  const max = 4 + brief.lifestyles.length * 3 + (brief.destinations.length ? 2 : 0) + 1;

  return all
    .filter((p) => p.transaction === brief.transaction && p.status !== "sold" && p.status !== "let")
    .filter((p) => !brief.destinations.length || brief.destinations.includes(p.destination))
    .filter((p) => !brief.minBedrooms || (p.bedrooms ?? brief.minBedrooms) >= brief.minBedrooms)
    .map((p) => {
      let score = 0;
      const reasons: Localized[] = [];

      if (budget) {
        // budget fit is scored first; reasons are re-ordered below so lifestyle reasons lead
        if (p.priceOnRequest || !p.price) {
          if (budget.min >= 2_500_000 || brief.transaction === "rent") {
            score += 2;
            reasons.push(L("Offered privately — price shared on request", "Ofrecida en privado: precio bajo petición"));
          } else return null;
        } else {
          const v = eur(p);
          if (v >= budget.min && v <= budget.max) {
            score += 4;
            reasons.push(L("Within your budget", "Dentro de su presupuesto"));
          } else if (v >= budget.min * 0.8 && v <= budget.max * 1.15) {
            score += 1;
            reasons.push(L("Close to your budget — room to negotiate", "Cerca de su presupuesto: margen de negociación"));
          } else return null;
        }
      }

      let hits = 0;
      for (const l of brief.lifestyles) {
        if (SIGNALS[l].test(p)) {
          hits++;
          score += 3;
          reasons.push(SIGNALS[l].reason);
        }
      }
      if (brief.lifestyles.length && !hits) return null;
      if (brief.destinations.length) score += 2;
      if (p.featured) score += 1;

      return { property: p, score, fit: Math.min(98, Math.round((score / max) * 100)), reasons };
    })
    .filter((m): m is Match => m !== null)
    .sort((a, b) => b.score - a.score || Number(b.property.featured) - Number(a.property.featured));
}

/* ───────────────────────────── Discovery journey ───────────────────────────── */

export interface JourneyStop {
  time: string;
  title: Localized;
  detail: Localized;
  propertySlug?: string;
}
export interface JourneyDay {
  destination: DestinationSlug;
  label: Localized;
  stops: JourneyStop[];
}

const ARRIVAL: Record<DestinationSlug, { airport: string; base: Localized }> = {
  "dominican-republic": { airport: "Punta Cana International Airport (PUJ)", base: L("a private villa or resort suite in Cap Cana", "una villa privada o suite en Cap Cana") },
  barcelona: { airport: "Barcelona El Prat (BCN) or private aviation terminal", base: L("a hotel suite in the upper city", "una suite de hotel en la zona alta") },
  madrid: { airport: "Madrid-Barajas (MAD) or private aviation terminal", base: L("a hotel suite in Salamanca", "una suite de hotel en Salamanca") },
};

/** A short, chauffeured viewing journey built from the top matches. */
export function buildJourney(matches: Match[], areasByDestination: Record<string, string[]>): JourneyDay[] {
  const top = matches.slice(0, 6);
  const byDest = new Map<DestinationSlug, Match[]>();
  for (const m of top) {
    const list = byDest.get(m.property.destination) ?? [];
    if (list.length < 3) list.push(m);
    byDest.set(m.property.destination, list);
  }
  const days: JourneyDay[] = [];
  let first = true;
  for (const [dest, list] of byDest) {
    const a = ARRIVAL[dest];
    const areas = (areasByDestination[dest] ?? []).slice(0, 3).join(", ");
    days.push({
      destination: dest,
      label: first ? L("Arrival", "Llegada") : L("Onward journey", "Siguiente destino"),
      stops: [
        {
          time: first ? "—" : "09:00",
          title: first ? L("Met on arrival", "Recepción a su llegada") : L("Private transfer", "Traslado privado"),
          detail: L(
            `Your chauffeur meets you at ${a.airport} and takes you to ${a.base.en}.`,
            `Su chófer le recibe en ${a.airport} y le acompaña a ${a.base.es}.`,
          ),
        },
        {
          time: "17:30",
          title: L("Orientation drive", "Recorrido de orientación"),
          detail: L(
            `A slow drive with your advisor through ${areas} — to feel each area before seeing any house.`,
            `Un recorrido pausado con su asesor por ${areas}, para sentir cada zona antes de ver ninguna casa.`,
          ),
        },
      ],
    });
    days.push({
      destination: dest,
      label: L("Private viewings", "Visitas privadas"),
      stops: [
        ...list.map((m, i) => ({
          time: ["10:00", "12:00", "16:00"][i],
          title: L(m.property.title, m.property.title),
          detail: L(
            `Private viewing in ${m.property.neighborhood}, with the owner's representative where possible.`,
            `Visita privada en ${m.property.neighborhood}, con el representante del propietario cuando sea posible.`,
          ),
          propertySlug: m.property.slug,
        })),
        {
          time: "13:30",
          title: L("Lunch & neighbourhood", "Almuerzo y barrio"),
          detail: L("Lunch nearby, then schools, clubs or the marina — whatever matters to you.", "Almuerzo en la zona y, después, colegios, clubes o la marina: lo que sea importante para usted."),
        },
        {
          time: "19:00",
          title: L("Debrief with your advisor", "Conclusiones con su asesor"),
          detail: L("We compare what you saw, refine the brief and line up second viewings or off-market options.", "Comparamos lo visto, afinamos el encargo y preparamos segundas visitas u opciones fuera de mercado."),
        },
      ].sort((x, y) => x.time.localeCompare(y.time)),
    });
    first = false;
  }
  return days;
}

export function summarizeBrief(brief: Brief, locale: Locale) {
  const ls = brief.lifestyles.map((l) => LIFESTYLES.find((x) => x.id === l)!.label[locale]).join(", ");
  const b = BUDGETS[brief.transaction].find((x) => x.id === brief.budget)?.label[locale] ?? "—";
  return locale === "es"
    ? `Encargo privado — ${brief.transaction === "sale" ? "compra" : "alquiler"}; estilo de vida: ${ls || "abierto"}; presupuesto: ${b}.`
    : `Private brief — ${brief.transaction === "sale" ? "purchase" : "rental"}; lifestyle: ${ls || "open"}; budget: ${b}.`;
}
