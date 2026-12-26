import { AD_MONTHS_EN, AD_MONTHS_NE, BS_MONTHS_EN, WEEKDAY_LONG_EN, WEEKDAY_LONG_NE } from "../data/calendarNames.ts";
import { BS_MONTHS_NE } from "../data/months.ts";
import { DAY, monthStart, todayBS } from "./nepaliCalendar.ts";
import { panchangaAt, sunTimes, tithiWithPaksha, karanaName } from "./panchanga.ts";
import { digits, type Lang } from "./format.ts";
import { NAKSHATRA_EN, NAKSHATRA_NE, YOG_EN, YOG_NE } from "../data/calendarNames.ts";
import { formatClock } from "./time.ts";

/** Everything the home hero and the dashboard show about today */
export function describeToday(lang: Lang) {
  const en = lang === "en";
  const [by, bm, bd] = todayBS();
  const tm = monthStart(by, bm) + (bd - 1) * DAY;
  const a = new Date(tm);
  const p = panchangaAt(tm);
  const sun = sunTimes(tm);
  const bsMonth = (en ? BS_MONTHS_EN : BS_MONTHS_NE)[bm];
  const tithi = tithiWithPaksha(p.t, lang);
  const weekday = (en ? WEEKDAY_LONG_EN : WEEKDAY_LONG_NE)[a.getUTCDay()];
  const adMonths = en ? AD_MONTHS_EN : AD_MONTHS_NE;
  return {
    /** "Monday, 2 November 2026" or the Nepali (BS) form */
    heroLine: en
      ? weekday + ", " + a.getUTCDate() + " " + adMonths[a.getUTCMonth()] + " " + a.getUTCFullYear()
      : weekday + ", " + digits(bd, lang) + " " + bsMonth + " " + digits(by, lang),
    bsLine: digits(bd, lang) + " " + bsMonth + " " + digits(by, lang),
    weekdayTithi: weekday + " · " + tithi,
    tithi,
    nakshatra: (en ? NAKSHATRA_EN : NAKSHATRA_NE)[p.n],
    yog: (en ? YOG_EN : YOG_NE)[p.y],
    karana: karanaName(p.k, lang),
    sunrise: (en ? "Sunrise " : "सूर्योदय ") + formatClock(sun[0], lang),
    sunset: (en ? "Sunset " : "सूर्यास्त ") + formatClock(sun[1], lang),
  };
}
