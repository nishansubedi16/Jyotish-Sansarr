import { digits, toNeDigits, type Lang } from "./format.ts";

/** Minutes after midnight -> "05:20 PM" / "०५:२० साँझ" */
export function formatClock(minutes: number, lang: Lang): string {
  const x = Math.round(minutes) % 1440;
  const h = Math.floor(x / 60);
  const m = x % 60;
  const h12 = h % 12 || 12;
  const t = (h12 < 10 ? "0" : "") + h12 + ":" + (m < 10 ? "0" : "") + m;
  return lang === "en" ? t + (h < 12 ? " AM" : " PM") : toNeDigits(t) + (h < 12 ? " बिहान" : " साँझ");
}

export { digits };
