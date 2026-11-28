import type { Metadata } from "next";
import { ListingPage } from "@/components/search/ListingPage";

export const metadata: Metadata = { title: "Properties for sale", description: "Exceptional residences for sale in the Dominican Republic, Barcelona and Madrid." };

export default function BuyPage() {
  return <ListingPage transaction="sale" />;
}
