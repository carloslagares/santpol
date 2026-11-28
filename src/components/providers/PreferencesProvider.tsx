"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";
import type { AreaUnit, Currency, Locale } from "@/lib/types";

const FAV_KEY = "santpol:favorites";
const PREFS_KEY = "santpol:prefs";

interface Ctx {
  locale: Locale;
  currency: Currency;
  unit: AreaUnit;
  t: Dictionary;
  setLocale: (l: Locale) => void;
  setCurrency: (c: Currency) => void;
  setUnit: (u: AreaUnit) => void;
  favorites: string[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  pending: boolean;
}

const PreferencesContext = createContext<Ctx | null>(null);


/**
 * Visitor preferences (language, currency, units) and saved properties.
 * Everything lives in localStorage so the site can be served as static files
 * (GitHub Pages). Pages pre-render in English / EUR / m² and switch on mount.
 */
export function PreferencesProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [currency, setCurrencyState] = useState<Currency>("EUR");
  const [unit, setUnitState] = useState<AreaUnit>("sqm");
  const pending = false;
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) setFavorites(JSON.parse(raw));
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) ?? "{}");
      if (prefs.locale === "es") setLocaleState("es");
      if (prefs.currency === "USD") setCurrencyState("USD");
      if (prefs.unit === "sqft") setUnitState("sqft");
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ locale, currency, unit }));
    } catch {
      /* storage unavailable */
    }
  }, [locale, currency, unit]);

  const persistFavorites = (next: string[]) => {
    setFavorites(next);
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  };

  const value = useMemo<Ctx>(
    () => ({
      locale,
      currency,
      unit,
      t: getDictionary(locale),
      pending,
      setLocale: setLocaleState,
      setCurrency: setCurrencyState,
      setUnit: setUnitState,
      favorites,
      isFavorite: (id) => favorites.includes(id),
      toggleFavorite: (id) =>
        persistFavorites(favorites.includes(id) ? favorites.filter((f) => f !== id) : [...favorites, id]),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, currency, unit, favorites],
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePrefs() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error("usePrefs must be used within PreferencesProvider");
  return ctx;
}
