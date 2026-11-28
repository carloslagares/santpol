"use client";

import dynamic from "next/dynamic";

/** Client-only wrapper so Leaflet never runs during SSR. */
export const DemoMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-ivory-deep" />,
});
