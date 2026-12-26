import { AD_MONTHS_EN, AD_MONTHS_NE, BS_MONTHS_EN, WEEKDAY_SHORT_EN, WEEKDAY_SHORT_NE } from "../../data/calendarNames.ts";
import { BS_MONTHS_NE } from "../../data/months.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { DAY, monthLength, monthStart, todayBS } from "../../utils/nepaliCalendar.ts";

const SHORT_EN = AD_MONTHS_EN.map((m) => m.slice(0, 3));

/** Small month calendar next to the kundali form (English or Nepali, by language) */
export default function MiniCalendar() {
  const { lang, n } = usePrefs();
  const en = lang === "en";
  const now = new Date();
  const [by, bm, bd] = todayBS();
  const months = en ? AD_MONTHS_EN : AD_MONTHS_NE;

  let title: string, offset: number, count: number, today: number;
  if (en) {
    const y = now.getFullYear(), m = now.getMonth();
    title = months[m] + " " + y;
    offset = new Date(Date.UTC(y, m, 1)).getUTCDay();
    count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    today = now.getDate();
  } else {
    title = BS_MONTHS_NE[bm] + " " + n(by);
    offset = new Date(monthStart(by, bm)).getUTCDay();
    count = monthLength(by, bm);
    today = bd;
  }

  const first = new Date(monthStart(by, bm));
  const last = new Date(monthStart(by, bm) + (monthLength(by, bm) - 1) * DAY);
  const note = en
    ? BS_MONTHS_EN[bm] + " " + by + " begins on " + SHORT_EN[first.getUTCMonth()] + " " + first.getUTCDate()
    : "अंग्रेजी: " + months[first.getUTCMonth()] + " " + n(first.getUTCDate()) + " – " + months[last.getUTCMonth()] + " " + n(last.getUTCDate()) + ", " + n(last.getUTCFullYear());

  return (
    <aside className="mini-calendar" aria-label="Calendar">
      <h3>{title}</h3>
      <div className="mini-calendar-grid">
        {(en ? WEEKDAY_SHORT_EN : WEEKDAY_SHORT_NE).map((w) => <b key={w}>{w}</b>)}
        {Array.from({ length: offset }, (_, i) => <span key={"o" + i} />)}
        {Array.from({ length: count }, (_, i) => {
          const d = i + 1;
          const cls = ((d + offset - 1) % 7 === 6 ? "is-saturday" : "") + (d === today ? " is-today" : "");
          return <span key={d} className={cls.trim()}>{n(d)}</span>;
        })}
      </div>
      <small>{note}</small>
    </aside>
  );
}
