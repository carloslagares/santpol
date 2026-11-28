/**
 * SANTPOL domain model.
 * These types are the contract between the data layer (src/lib/data, src/lib/repository.ts)
 * and the presentation layer. A future CMS, CRM or MLS integration only needs to
 * produce objects of these shapes.
 */

export type Locale = "en" | "es";
export type Currency = "EUR" | "USD";
export type AreaUnit = "sqm" | "sqft";

/** Text that exists in every supported locale. */
export type Localized = Record<Locale, string>;

export type CountryCode = "DO" | "ES";
export type DestinationSlug = "dominican-republic" | "barcelona" | "madrid";
export type TransactionType = "sale" | "rent";
export type ListingStatus = "available" | "under-offer" | "reserved" | "sold" | "let";

export type PropertyType =
  | "villa"
  | "estate"
  | "penthouse"
  | "apartment"
  | "townhouse"
  | "beachfront-estate"
  | "golf-residence";

export type Amenity =
  | "pool"
  | "beachfront"
  | "ocean-views"
  | "golf-views"
  | "gated"
  | "garden"
  | "large-plot"
  | "rooftop"
  | "gym"
  | "spa"
  | "concierge"
  | "elevator"
  | "smart-home"
  | "staff-quarters"
  | "garage"
  | "security";

export type CollectionSlug =
  | "waterfront-living"
  | "golf-estates"
  | "architectural-masterpieces"
  | "private-estates"
  | "city-residences"
  | "penthouses"
  | "mediterranean-living"
  | "tropical-retreats";

export interface PropertyImage {
  src: string;
  alt: Localized;
  /** Withheld images are only shared privately with qualified buyers. */
  confidential?: boolean;
}

export interface PointOfInterest {
  name: string;
  kind: "beach" | "golf" | "airport" | "school" | "dining" | "culture" | "marina" | "park" | "shopping" | "health";
  distance: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  tagline: Localized;
  country: CountryCode;
  destination: DestinationSlug;
  city: string;
  neighborhood: string;
  transaction: TransactionType;
  type: PropertyType;
  /** Price in `currency`. For rentals this is the monthly rent. */
  price: number;
  currency: Currency;
  priceOnRequest?: boolean;
  /** Undefined when the source listing does not disclose it. */
  bedrooms?: number;
  bathrooms?: number;
  /** Built area in square metres. */
  builtArea?: number;
  /** Plot area in square metres, when applicable. */
  plotArea?: number;
  yearBuilt?: number;
  architect?: string;
  amenities: Amenity[];
  coordinates: { lat: number; lng: number };
  /** Confidential listings show an approximate area rather than the exact location. */
  confidential: boolean;
  images: PropertyImage[];
  summary: Localized;
  description: Localized[];
  highlights: Localized[];
  pointsOfInterest: PointOfInterest[];
  featured: boolean;
  collections: CollectionSlug[];
  status: ListingStatus;
  /** ISO date the listing was published (demonstration). */
  listedAt: string;
  advisorId: string;
  /** Where the listing information came from. Absent = fictional SANTPOL demo listing. */
  source?: { name: string; url: string };
  /** Price shown as "from" (e.g. a development with several units). */
  priceFrom?: boolean;
}

export interface Destination {
  slug: DestinationSlug;
  name: Localized;
  country: CountryCode;
  heroImage: string;
  secondaryImage: string;
  kicker: Localized;
  intro: Localized;
  body: Localized[];
  areas: { name: string; note: Localized }[];
  center: { lat: number; lng: number; zoom: number };
}

export interface Collection {
  slug: CollectionSlug;
  name: Localized;
  description: Localized;
  image: string;
}

export interface Advisor {
  id: string;
  name: string;
  role: Localized;
  languages: string[];
  office: string;
  phone: string;
  whatsapp: string;
  email: string;
}

export interface JournalArticle {
  slug: string;
  title: Localized;
  excerpt: Localized;
  category: Localized;
  destination?: DestinationSlug;
  image: string;
  readingMinutes: number;
  publishedAt: string;
  body: { heading?: Localized; text: Localized }[];
}

export interface PropertyFilters {
  q?: string;
  transaction?: TransactionType;
  destination?: DestinationSlug;
  city?: string;
  neighborhood?: string;
  types?: PropertyType[];
  minPrice?: number;
  maxPrice?: number;
  minBeds?: number;
  minBaths?: number;
  minBuilt?: number;
  minPlot?: number;
  amenities?: Amenity[];
  collection?: CollectionSlug;
  sort?: "featured" | "newest" | "price-asc" | "price-desc";
}
