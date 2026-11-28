"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Lock, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { usePrefs } from "@/components/providers/PreferencesProvider";
import { media } from "@/lib/media";
import type { PropertyImage } from "@/lib/types";

/** Editorial gallery grid with a full-screen viewer (keyboard + swipe friendly). */
export function Gallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const { t, locale } = usePrefs();
  const [index, setIndex] = useState<number | null>(null);
  const visible = images;
  const open = (i: number) => !visible[i].confidential && setIndex(i);

  const step = useCallback(
    (d: number) =>
      setIndex((i) => {
        if (i === null) return i;
        let n = i;
        for (let k = 0; k < visible.length; k++) {
          n = (n + d + visible.length) % visible.length;
          if (!visible[n].confidential) return n;
        }
        return i;
      }),
    [visible],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, step]);

  const tile = (i: number, cls: string, sizes: string, priority = false) => {
    const im = visible[i];
    if (!im) return null;
    return (
      <button
        key={i}
        type="button"
        onClick={() => open(i)}
        className={`img-zoom relative overflow-hidden bg-sand ${cls}`}
        aria-label={im.confidential ? t.property.withheld : `${t.property.viewGallery}: ${im.alt[locale]}`}
        disabled={im.confidential}
      >
        <Image
          src={media(im.src, 1800)}
          alt={im.alt[locale]}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${im.confidential ? "scale-110 blur-2xl" : ""}`}
        />
        {im.confidential && (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-forest/50 text-ivory">
            <Lock size={18} strokeWidth={1.3} />
            <span className="eyebrow">{t.property.withheld}</span>
          </span>
        )}
      </button>
    );
  };

  return (
    <>
      <div className="grid gap-2 md:h-[78vh] md:grid-cols-4 md:grid-rows-2">
        {tile(0, "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto", "(min-width: 768px) 50vw, 100vw", true)}
        <div className="hidden md:contents">
          {tile(1, "", "25vw")}
          {tile(2, "", "25vw")}
          {tile(3, "", "25vw")}
          <div className="relative">
            {tile(4, "absolute inset-0", "25vw") ?? <div className="h-full bg-sand" />}
            {visible.length > 5 && (
              <button
                onClick={() => setIndex(0)}
                className="absolute bottom-4 right-4 bg-ivory px-4 py-2.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-forest"
              >
                {t.property.viewGallery} · {visible.length}
              </button>
            )}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between md:hidden">
        <p className="text-xs text-muted">
          {visible.length} {t.property.photos}
        </p>
        <button onClick={() => setIndex(0)} className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-forest">
          {t.property.viewGallery}
        </button>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-[#0f1a17] text-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${title} — ${t.property.viewGallery}`}
          >
            <div className="flex h-16 shrink-0 items-center justify-between px-6">
              <p className="font-display text-lg">{title}</p>
              <p className="text-xs tracking-[0.2em] text-ivory/60">
                {index + 1} / {visible.length}
              </p>
              <button onClick={() => setIndex(null)} aria-label={t.nav.close}>
                <X size={22} strokeWidth={1.2} />
              </button>
            </div>
            <div
              className="relative flex-1"
              onTouchStart={(e) => ((e.currentTarget as HTMLElement).dataset.x = String(e.touches[0].clientX))}
              onTouchEnd={(e) => {
                const x0 = Number((e.currentTarget as HTMLElement).dataset.x);
                const dx = e.changedTouches[0].clientX - x0;
                if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div key={index} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Image src={media(visible[index].src, 2400, 82)} alt={visible[index].alt[locale]} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button onClick={() => step(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 p-3 hover:bg-ivory/10" aria-label="Previous">
                <ChevronLeft size={28} strokeWidth={1} />
              </button>
              <button onClick={() => step(1)} className="absolute right-4 top-1/2 -translate-y-1/2 p-3 hover:bg-ivory/10" aria-label="Next">
                <ChevronRight size={28} strokeWidth={1} />
              </button>
            </div>
            <p className="shrink-0 px-6 py-4 text-center text-xs text-ivory/60">{visible[index].alt[locale]}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
