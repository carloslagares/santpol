import { BASE_PATH } from "@/lib/media";
import type { Property } from "@/lib/types";

export interface MapPin {
  id: string;
  lat: number;
  lng: number;
  label: string;
  href?: string;
  approximate?: boolean;
  title?: string;
}

export const toPin = (p: Property, label: string): MapPin => ({
  id: p.id,
  lat: p.coordinates.lat,
  lng: p.coordinates.lng,
  label,
  href: `${BASE_PATH}/properties/${p.slug}/`,
  approximate: p.confidential,
  title: p.title,
});
