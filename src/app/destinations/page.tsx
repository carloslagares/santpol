import type { Metadata } from "next";
import DestinationsView from "./_view";

export const metadata: Metadata = { title: "Destinations", description: "The Dominican Republic, Barcelona and Madrid." };

export default function Page() {
  return <DestinationsView />;
}
