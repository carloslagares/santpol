/**
 * Data access layer.
 * The UI only talks to these functions. Today they read local demonstration
 * data; tomorrow they can call a CMS, CRM, MLS feed or database without any
 * change to components or pages.
 */
import { advisors } from "./data/advisors";
import { collections, destinations } from "./data/destinations";
import { gadesProperties } from "./data/gades-stackhouse";
import { articles } from "./data/journal";
import { demoProperties } from "./data/properties";
import type {
  CollectionSlug,
  DestinationSlug,
  Property,
} from "./types";

const allProperties: Property[] = [...gadesProperties, ...demoProperties];


export function getProperties(): Property[] {
  return allProperties;
}

export function getProperty(slug: string): Property | undefined {
  return allProperties.find((p) => p.slug === slug);
}

export function getFeaturedProperties(limit = 6): Property[] {
  return allProperties.filter((p) => p.featured && p.transaction === "sale").slice(0, limit);
}

export function getPropertiesByDestination(slug: DestinationSlug): Property[] {
  return allProperties.filter((p) => p.destination === slug);
}

export function getSimilarProperties(property: Property, limit = 3): Property[] {
  return allProperties
    .filter((p) => p.id !== property.id)
    .map((p) => {
      let score = 0;
      if (p.destination === property.destination) score += 3;
      if (p.transaction === property.transaction) score += 2;
      if (p.type === property.type) score += 2;
      score += p.collections.filter((c) => property.collections.includes(c)).length;
      return { p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ p }) => p);
}

export { filterProperties } from "./filters";

export function getDestinations() {
  return destinations;
}
export function getDestination(slug: string) {
  return destinations.find((d) => d.slug === slug);
}
export function getCollections() {
  return collections;
}
export function getCollection(slug: string) {
  return collections.find((c) => c.slug === (slug as CollectionSlug));
}
export function getPropertiesByCollection(slug: CollectionSlug) {
  return allProperties.filter((p) => p.collections.includes(slug));
}
export function getAdvisor(id: string) {
  return advisors.find((a) => a.id === id) ?? advisors[0];
}
export function getAdvisors() {
  return advisors;
}
export function getArticles() {
  return [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}
export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

/** Distinct cities / neighbourhoods for filter menus. */
export function getLocationTree() {
  const tree: Record<string, Record<string, Set<string>>> = {};
  for (const p of allProperties) {
    tree[p.destination] ??= {};
    tree[p.destination][p.city] ??= new Set();
    tree[p.destination][p.city].add(p.neighborhood);
  }
  return Object.fromEntries(
    Object.entries(tree).map(([d, cities]) => [
      d,
      Object.fromEntries(Object.entries(cities).map(([c, n]) => [c, [...n].sort()])),
    ]),
  ) as Record<DestinationSlug, Record<string, string[]>>;
}
