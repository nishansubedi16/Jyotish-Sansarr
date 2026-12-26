import { AD_MONTHS_EN, AD_MONTHS_NE } from "../data/calendarNames.ts";
import { digits, type Lang } from "./format.ts";

/** 2 November 2027 / २ नोभेम्बर २०२७ */
export function formatDate(d: Date, lang: Lang): string {
  const months = lang === "en" ? AD_MONTHS_EN : AD_MONTHS_NE;
  return digits(d.getDate(), lang) + " " + months[d.getMonth()] + " " + digits(d.getFullYear(), lang);
}
