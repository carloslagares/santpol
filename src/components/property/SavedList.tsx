"use client";

import Link from "next/link";
import { PlainHeader } from "@/components/editorial/PageHero";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import type { Property } from "@/lib/types";
import { PropertyCard } from "./PropertyCard";

export function SavedList({ properties }: { properties: Property[] }) {
  const { t, favorites } = usePrefs();
  const saved = properties.filter((p) => favorites.includes(p.id));
  return (
    <>
      <PlainHeader eyebrow={t.nav.saved} title={t.saved.title} lede={t.saved.lede} />
      <div className="container-sp pb-32">
        {saved.length === 0 ? (
          <div className="border-t border-line py-20 text-center">
            <p className="font-display text-3xl">{t.saved.empty}</p>
            <Link href="/buy" className="btn btn-primary mt-10">{t.saved.browse}</Link>
          </div>
        ) : (
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
            {saved.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
