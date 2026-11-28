import type { Metadata } from "next";
import { getCollection, getCollections } from "@/lib/repository";
import CollectionView from "./_view";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection((await params).slug);
  return c ? { title: c.name.en, description: c.description.en } : {};
}

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <CollectionView slug={(await params).slug} />;
}
