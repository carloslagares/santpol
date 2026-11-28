import type { Metadata } from "next";
import { ListingPage } from "@/components/search/ListingPage";

export const metadata: Metadata = { title: "Properties for rent", description: "Long-term rentals of exceptional homes in the Dominican Republic, Barcelona and Madrid." };

export default function RentPage() {
  return <ListingPage transaction="rent" />;
}
