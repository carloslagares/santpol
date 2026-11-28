import type { Metadata } from "next";
import { SavedList } from "@/components/property/SavedList";
import { getProperties } from "@/lib/repository";

export const metadata: Metadata = { title: "Saved residences", robots: { index: false } };

export default function SavedPage() {
  return <SavedList properties={getProperties()} />;
}
