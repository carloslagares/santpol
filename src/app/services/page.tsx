import type { Metadata } from "next";
import ServicesView from "./_view";

export const metadata: Metadata = { title: "Private brokerage services" };

export default function Page() {
  return <ServicesView />;
}
