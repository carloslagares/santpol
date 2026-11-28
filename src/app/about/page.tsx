import type { Metadata } from "next";
import AboutView from "./_view";

export const metadata: Metadata = { title: "About SANTPOL" };

export default function Page() {
  return <AboutView />;
}
