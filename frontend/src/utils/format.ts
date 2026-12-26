// Small helpers for language, digits and currency.

export type Lang = "en" | "ne";
export type Currency = "NPR" | "USD" | "INR";

const NE_DIGITS = "०१२३४५६७८९";

/** 123 -> "१२३" */
export const toNeDigits = (v: string | number): string =>
  String(v).replace(/\d/g, (d) => NE_DIGITS[+d]);

/** "१२३" -> 123 (plain digits also work) */
export const fromDigits = (v: string): number =>
  +String(v).replace(/[०-९]/g, (c) => String(NE_DIGITS.indexOf(c)));

/** Shows digits in the chosen language */
export const digits = (v: string | number, lang: Lang): string =>
  lang === "ne" ? toNeDigits(v) : String(v);

/**
 * Changes every "Rs 250" / "रु २५०" inside a text to the chosen currency.
 * Prices are written in NPR everywhere; USD and INR are only for display.
 */
export function convertCurrency(text: string, currency: Currency, lang: Lang): string {
  if (currency === "NPR") return text;
  return text.replace(/(Rs |रु )([\d०-९]+)/g, (_m, _prefix, num: string) => {
    const npr = fromDigits(num);
    const value = currency === "USD" ? (npr / 140).toFixed(2) : Math.round(npr * 0.625);
    return (currency === "USD" ? "$" : "₹") + digits(value, lang);
  });
}

/** A price written the same way as the rest of the site: "Rs 250" or "रु २५०" */
export const rs = (amount: number, lang: Lang): string =>
  lang === "ne" ? "रु " + toNeDigits(amount) : "Rs " + amount;

export const capitalize = (n: string): string => (n ? n.charAt(0).toUpperCase() + n.slice(1) : n);
