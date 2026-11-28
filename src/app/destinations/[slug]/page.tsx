import type { Metadata } from "next";
import { getDestination, getDestinations } from "@/lib/repository";
import DestinationView from "./_view";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDestination((await params).slug);
  return d ? { title: `Luxury property in ${d.name.en}`, description: d.intro.en } : {};
}

export function generateStaticParams() {
  return getDestinations().map((d) => ({ slug: d.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <DestinationView slug={(await params).slug} />;
}
