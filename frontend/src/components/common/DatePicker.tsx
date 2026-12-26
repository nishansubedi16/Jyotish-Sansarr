import { usePrefs } from "../../store/PrefsContext.tsx";
import type { DateValue } from "../../hooks/useDateValue.ts";
import { AD_MONTHS_EN } from "../../data/calendarNames.ts";
import { BS_MONTHS_NE } from "../../data/months.ts";
import { todayBS } from "../../utils/nepaliCalendar.ts";

interface Props {
  value: DateValue;
  onChange: (v: DateValue) => void;
  /** true = this year and next year (for appointments); false = birth years */
  future?: boolean;
}

const SHORT_EN = AD_MONTHS_EN.map((m) => m.slice(0, 3));

/** Year / Month / Day selects. English shows AD dates, Nepali shows BS dates. */
export default function DatePicker({ value, onChange, future }: Props) {
  const { lang, n } = usePrefs();
  const en = lang === "en";

  const years: number[] = [];
  if (future) {
    const y0 = en ? new Date().getFullYear() : todayBS()[0];
    years.push(y0, y0 + 1);
  } else {
    for (let y = en ? new Date().getFullYear() : 2083; y >= (en ? 1940 : 2000); y--) years.push(y);
  }
  const months = en ? SHORT_EN : BS_MONTHS_NE;
  const days = Array.from({ length: en ? 31 : 32 }, (_, i) => i + 1);
  const set = (k: keyof DateValue) => (e: React.ChangeEvent<HTMLSelectElement>) => onChange({ ...value, [k]: e.target.value });

  return (
    <div className="date-picker">
      <select aria-label={en ? "Year" : "वर्ष"} value={value.y} onChange={set("y")}>
        <option value="">{en ? "Year" : "वर्ष"}</option>
        {years.map((y) => <option key={y} value={y}>{n(y)}</option>)}
      </select>
      <select aria-label={en ? "Month" : "महिना"} value={value.m} onChange={set("m")}>
        <option value="">{en ? "Month" : "महिना"}</option>
        {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
      </select>
      <select aria-label={en ? "Day" : "गते"} value={value.d} onChange={set("d")}>
        <option value="">{en ? "Day" : "गते"}</option>
        {days.map((d) => <option key={d} value={d}>{n(d)}</option>)}
      </select>
    </div>
  );
}
