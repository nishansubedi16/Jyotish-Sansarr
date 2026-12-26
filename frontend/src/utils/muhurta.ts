import { DAY, monthStart, todayBS } from "./nepaliCalendar.ts";
import { sunTimes } from "./panchanga.ts";

// Rahu Kaal is the Nth of 8 equal parts of the day, by weekday (Sunday first)
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];

/** `sun` = real [sunrise, sunset] in minutes after midnight (from the weather service); if missing, the built-in calculation is used.
 *  Today's weekday (0 = Sunday), plus Rahu Kaal, Abhijit and Brahma Muhurta as minutes after midnight [start, end] */
export function todayTimings(sun?: [number, number]) {
  const [by, bm, bd] = todayBS();
  const tm = monthStart(by, bm) + (bd - 1) * DAY;
  const weekday = new Date(tm).getUTCDay();
  const [rise, set] = sun ?? sunTimes(tm);
  const day = set - rise;
  const part = day / 8;
  const rahuStart = rise + part * (RAHU_PART[weekday] - 1);
  return {
    weekday,
    rahu: [rahuStart, rahuStart + part] as [number, number],
    abhijit: [rise + (day * 7) / 15, rise + (day * 8) / 15] as [number, number],
    brahma: [rise - 96, rise - 48] as [number, number],
  };
}
