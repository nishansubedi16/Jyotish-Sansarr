// Approximate Panchanga (tithi, nakshatra, yog, karana) and sunrise/sunset for Kathmandu.
import {
  KARANA_EN, KARANA_NE, TITHI_EN, TITHI_NE,
} from "../data/calendarNames.ts";
import { DAY } from "./nepaliCalendar.ts";
import type { Lang } from "./format.ts";

const RD = Math.PI / 180;
const sd = (x: number) => Math.sin(x * RD);

/** Sun and Moon longitude in degrees */
function longitudes(t: number): [number, number] {
  const T = (t / DAY + 2440587.5 - 2451545) / 36525;
  const M = 357.52911 + 35999.05029 * T;
  const S = 280.46646 + 36000.76983 * T + (1.914602 - 0.004817 * T) * sd(M) + 0.019993 * sd(2 * M) + 0.000289 * sd(3 * M);
  const Lm = 218.3164477 + 481267.88123421 * T;
  const D = 297.8501921 + 445267.1114034 * T;
  const P = 134.9633964 + 477198.8675055 * T;
  const F = 93.272095 + 483202.0175233 * T;
  const Mo = Lm + 6.288774 * sd(P) + 1.274027 * sd(2 * D - P) + 0.658314 * sd(2 * D) + 0.213618 * sd(2 * P)
    - 0.185116 * sd(M) - 0.114332 * sd(2 * F) + 0.058793 * sd(2 * D - 2 * P) + 0.057066 * sd(2 * D - M - P)
    + 0.053322 * sd(2 * D + P) + 0.045758 * sd(2 * D - M) - 0.040923 * sd(M - P) - 0.03472 * sd(D)
    - 0.030383 * sd(M + P) + 0.015327 * sd(2 * D - 2 * F) - 0.012528 * sd(P + 2 * F) + 0.01098 * sd(P - 2 * F)
    + 0.010674 * sd(4 * D - P) + 0.010034 * sd(3 * P);
  return [((S % 360) + 360) % 360, ((Mo % 360) + 360) % 360];
}

export interface Panchanga {
  t: number; // tithi 0-29
  n: number; // nakshatra 0-26
  y: number; // yog 0-26
  k: number; // karana 0-59
}

export function panchangaAt(d: number): Panchanga {
  const r = longitudes(d + 15 * 6e4);
  const e = ((r[1] - r[0]) % 360 + 360) % 360;
  const ay = 23.857 + 0.013969 * ((d / DAY + 2440587.5 - 2451545) / 365.25);
  const a = ((r[1] - ay) % 360 + 360) % 360;
  const b = ((r[0] - ay) % 360 + 360) % 360;
  return {
    t: Math.floor(e / 12),
    n: Math.floor(a / (360 / 27)),
    y: Math.floor(((a + b) % 360) / (360 / 27)),
    k: Math.floor(e / 6),
  };
}

/** [sunrise, sunset] in minutes after midnight (Nepal time) */
export function sunTimes(d: number): [number, number] {
  const dt = new Date(d);
  const n = Math.floor((d - Date.UTC(dt.getUTCFullYear(), 0, 0)) / DAY);
  const g = (2 * Math.PI / 365) * (n - 1);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const la = 27.7 * RD;
  const ha = Math.acos(Math.cos(90.833 * RD) / (Math.cos(la) * Math.cos(de)) - Math.tan(la) * Math.tan(de)) / RD;
  return [720 - 4 * (85.3 + ha) - eq + 345, 720 - 4 * (85.3 - ha) - eq + 345];
}

export function tithiName(t: number, lang: Lang): string {
  if (t === 29) return lang === "en" ? "Amavasya" : "औंसी";
  return (lang === "en" ? TITHI_EN : TITHI_NE)[t % 15];
}

/** "Shukla Pratipada" / "शुक्ल प्रतिपदा" */
export function tithiWithPaksha(t: number, lang: Lang): string {
  const paksha = t < 15 ? (lang === "en" ? "Shukla " : "शुक्ल ") : (lang === "en" ? "Krishna " : "कृष्ण ");
  return paksha + tithiName(t, lang);
}

export function karanaName(k: number, lang: Lang): string {
  const i = k === 0 ? 7 : k >= 57 ? k - 49 : (k - 1) % 7;
  return (lang === "en" ? KARANA_EN : KARANA_NE)[i];
}
