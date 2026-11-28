import type { Metadata } from "next";
import { Suspense } from "react";
import ContactView from "./_view";

export const metadata: Metadata = { title: "Contact and private consultation" };

export default function Page() {
  return (
    <Suspense>
      <ContactView />
    </Suspense>
  );
}
