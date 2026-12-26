import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { convertCurrency, digits, type Currency, type Lang } from "../utils/format.ts";

interface Prefs {
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  /** Picks the English or Nepali text and shows prices in the chosen currency */
  t: (en: string, ne: string) => string;
  /** Number in the chosen language's digits */
  n: (v: string | number) => string;
}

const PrefsContext = createContext<Prefs | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [currency, setCurrency] = useState<Currency>("NPR");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback(
    (en: string, ne: string) => convertCurrency(lang === "en" ? en : ne, currency, lang),
    [lang, currency],
  );
  const n = useCallback((v: string | number) => digits(v, lang), [lang]);

  const value = useMemo(() => ({ lang, setLang, currency, setCurrency, t, n }), [lang, currency, t, n]);
  return <PrefsContext.Provider value={value}>{children}</PrefsContext.Provider>;
}

export function usePrefs(): Prefs {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePrefs must be used inside PrefsProvider");
  return ctx;
}
