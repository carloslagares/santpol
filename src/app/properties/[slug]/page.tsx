import type { Metadata } from "next";
import { getProperties, getProperty } from "@/lib/repository";
import PropertyView from "./_view";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProperty((await params).slug);
  if (!p) return {};
  return {
    title: `${p.title}, ${p.city}`,
    description: p.summary.en,
    openGraph: { images: p.images[0] ? [p.images[0].src] : [] },
  };
}

export function generateStaticParams() {
  return getProperties().map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <PropertyView slug={(await params).slug} />;
}
