import type { Metadata } from "next";
import SellView from "./_view";

export const metadata: Metadata = { title: "Sell with SANTPOL" };

export default function Page() {
  return <SellView />;
}
