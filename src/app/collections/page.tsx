import type { Metadata } from "next";
import CollectionsView from "./_view";

export const metadata: Metadata = { title: "The SANTPOL Collection" };

export default function Page() {
  return <CollectionsView />;
}
