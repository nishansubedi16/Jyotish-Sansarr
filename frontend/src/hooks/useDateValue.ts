import { useEffect, useState } from "react";
import { usePrefs } from "../store/PrefsContext.tsx";
import type { DateParts } from "../utils/nepaliCalendar.ts";

/** What the 3 selects of a date picker currently hold ("" = nothing chosen yet) */
export interface DateValue {
  y: string;
  m: string; // month index 0-11
  d: string;
}

export const EMPTY_DATE: DateValue = { y: "", m: "", d: "" };

/** Date picker state. It resets when the language changes, because English and Nepali years differ. */
export function useDateValue() {
  const { lang } = usePrefs();
  const [value, setValue] = useState<DateValue>(EMPTY_DATE);
  useEffect(() => {
    setValue(EMPTY_DATE);
  }, [lang]);
  return [value, setValue] as const;
}

export function toDateParts(v: DateValue): DateParts | null {
  if (!v.y || !v.m || !v.d) return null;
  return { y: +v.y, m: +v.m, d: +v.d };
}
