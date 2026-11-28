import type { Metadata } from "next";
import { Suspense } from "react";
import { ConciergeFlow } from "@/components/concierge/ConciergeFlow";

export const metadata: Metadata = {
  title: "Private concierge",
  description: "Tell us how you want to live. We prepare a private selection and a chauffeured discovery journey.",
};

export default function ConciergePage() {
  return (
    <Suspense>
      <ConciergeFlow />
    </Suspense>
  );
}
