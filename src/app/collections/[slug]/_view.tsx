"use client";

import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/editorial/PageHero";
import { Discovery } from "@/components/search/Discovery";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getCollection, getLocationTree, getPropertiesByCollection } from "@/lib/repository";


export default function CollectionView({ slug: rawSlug }: { slug: string }) {
  const c = getCollection(rawSlug);
  if (!c) notFound();
  const { t, locale } = usePrefs();
  const props = getPropertiesByCollection(c.slug).filter((p) => p.transaction === "sale");
  return (
    <>
      <PageHero image={c.image} eyebrow={t.home.collectionEyebrow} title={c.name[locale]} lede={c.description[locale]} height="min-h-[62svh]" />
      <div className="pt-10">
        <Suspense>
          <Discovery properties={props} transaction="sale" locationTree={getLocationTree()} />
        </Suspense>
      </div>
    </>
  );
}
