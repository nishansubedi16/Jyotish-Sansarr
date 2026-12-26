// Nepali (Bikram Sambat) calendar maths. Works for BS 2080-2090.
import { BS_MONTH_LENGTHS } from "../data/bsMonthLengths.ts";
import type { Lang } from "./format.ts";

export const DAY = 864e5;
// 1 Baisakh 2080 BS = 14 April 2023 AD
const BS_START = Date.UTC(2023, 3, 14);

export const monthLength = (y: number, m: number): number => BS_MONTH_LENGTHS[y][m];

/** Milliseconds (UTC) of the first day of a BS month */
export function monthStart(y: number, m: number): number {
  let s = BS_START;
  for (let k = 2080; k < y; k++) for (let i = 0; i < 12; i++) s += BS_MONTH_LENGTHS[k][i] * DAY;
  for (let i = 0; i < m; i++) s += BS_MONTH_LENGTHS[y][i] * DAY;
  return s;
}

/** Date -> [BS year, BS month 0-11, BS day] */
export function bsOf(t: number): [number, number, number] {
  for (let y = 2080; y <= 2090; y++)
    for (let m = 0; m < 12; m++) {
      const s = monthStart(y, m);
      if (t >= s && t < s + BS_MONTH_LENGTHS[y][m] * DAY) return [y, m, Math.floor((t - s) / DAY) + 1];
    }
  return [2083, 5, 13];
}

export interface DateParts {
  y: number;
  m: number; // month index 0-11
  d: number;
}

/**
 * Chosen birth date -> English (AD) date as YYYY-MM-DD, or "" when it is not a real date.
 * Nepali (BS) dates outside 2080-2090 are approximate.
 */
export function toAD(p: DateParts | null, lang: Lang): string {
  if (!p) return "";
  let t: Date;
  if (lang === "en") {
    t = new Date(Date.UTC(p.y, p.m, p.d));
    if (t.getUTCMonth() !== p.m) return "";
  } else if (BS_MONTH_LENGTHS[p.y]) {
    if (p.d > BS_MONTH_LENGTHS[p.y][p.m]) return "";
    t = new Date(monthStart(p.y, p.m) + (p.d - 1) * DAY);
  } else {
    t = new Date(Date.UTC(p.y - 57, 3, 14) + Math.round(p.m * 30.4 + p.d - 1) * DAY);
  }
  return t.toISOString().slice(0, 10);
}

/** Today's BS date (UTC midnight of the local date) */
export function todayBS(): [number, number, number] {
  const n = new Date();
  return bsOf(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
