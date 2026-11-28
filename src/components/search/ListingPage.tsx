"use client";

import { Suspense } from "react";
import { Discovery } from "@/components/search/Discovery";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { getLocationTree, getProperties } from "@/lib/repository";
import type { TransactionType } from "@/lib/types";

export function ListingPage({ transaction }: { transaction: TransactionType }) {
  const { t } = usePrefs();
  const properties = getProperties().filter((p) => p.transaction === transaction);
  return (
    <div className="pt-[var(--sp-header-h)]">
      <header className="container-sp pb-12 pt-16 md:pt-24">
        <p className="eyebrow flex items-center gap-4 text-champagne">
          <span className="h-px w-8 bg-current" />
          {transaction === "sale" ? t.nav.buy : t.nav.rent}
        </p>
        <h1 className="display-lg mt-6">{transaction === "sale" ? t.listing.forSale : t.listing.forRent}</h1>
        <p className="lede mt-5 max-w-xl">{transaction === "sale" ? t.listing.saleLede : t.listing.rentLede}</p>
      </header>
      <Suspense>
        <Discovery properties={properties} transaction={transaction} locationTree={getLocationTree()} />
      </Suspense>
    </div>
  );
}
