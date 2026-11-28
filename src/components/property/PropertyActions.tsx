"use client";

import { Check, Share2 } from "lucide-react";
import { useState } from "react";
import { DemoMap } from "@/components/map/DemoMap";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { FavoriteButton } from "./PropertyCard";

export function ShareButton({ title }: { title: string }) {
  const { t } = usePrefs();
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title, url });
            return;
          } catch {
            /* dismissed */
          }
        }
        await navigator.clipboard?.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }}
      className="flex h-10 items-center gap-2 border border-line-strong px-4 text-[0.62rem] font-semibold uppercase tracking-[0.2em] hover:border-forest"
    >
      {copied ? <Check size={14} strokeWidth={1.4} /> : <Share2 size={14} strokeWidth={1.4} />}
      {copied ? t.property.copied : t.property.share}
    </button>
  );
}

export function SaveButton({ id }: { id: string }) {
  return <FavoriteButton id={id} tone="dark" />;
}

export function PropertyMap({ lat, lng, approximate, label }: { lat: number; lng: number; approximate: boolean; label: string }) {
  return (
    <DemoMap
      pins={[{ id: "p", lat, lng, label, approximate }]}
      center={{ lat, lng }}
      zoom={approximate ? 12 : 14}
      activeId="p"
    />
  );
}
