"use client";

import { useMemo } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { convertPrice } from "@/lib/format";
import type { Property } from "@/lib/types";
import { DemoMap } from "./DemoMap";
import { toPin } from "./pins";

export function DestinationMap({ properties, center }: { properties: Property[]; center: { lat: number; lng: number; zoom: number } }) {
  const { currency } = usePrefs();
  const pins = useMemo(
    () =>
      properties.map((p) =>
        toPin(
          p,
          p.priceOnRequest || !p.price
            ? "POA"
            : new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1, style: "currency", currency }).format(convertPrice(p.price, p.currency, currency)),
        ),
      ),
    [properties, currency],
  );
  return <DemoMap pins={pins} center={{ lat: center.lat, lng: center.lng }} zoom={center.zoom} />;
}
