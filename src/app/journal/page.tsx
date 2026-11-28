import type { Metadata } from "next";
import JournalView from "./_view";

export const metadata: Metadata = { title: "The SANTPOL Journal" };

export default function Page() {
  return <JournalView />;
}
