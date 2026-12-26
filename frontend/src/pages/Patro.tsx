import { useState } from "react";
import {
  AD_MONTHS_EN, AD_MONTHS_NE, BS_MONTHS_EN, NAKSHATRA_EN, NAKSHATRA_NE, WEEKDAY_LONG_EN, WEEKDAY_LONG_NE,
  WEEKDAY_SHORT_EN, WEEKDAY_SHORT_NE, YOG_EN, YOG_NE,
} from "../data/calendarNames.ts";
import { BS_MONTHS_NE } from "../data/months.ts";
import { eventsOn } from "../data/patroEvents.ts";
import { usePrefs } from "../store/PrefsContext.tsx";
import { DAY, monthLength, monthStart, todayBS } from "../utils/nepaliCalendar.ts";
import { karanaName, panchangaAt, sunTimes, tithiName, tithiWithPaksha } from "../utils/panchanga.ts";
import { formatClock } from "../utils/time.ts";

interface Selected {
  y: number;
  m: number;
  d: number;
}

/** Nepali Patro: month calendar, events of the month and Panchanga of the chosen day */
export default function Patro() {
  const { lang, t, n } = usePrefs();
  const en = lang === "en";
  const [ty, tm, td] = todayBS();
  const [sel, setSel] = useState<Selected>({ y: ty, m: tm, d: td });

  const { y, m } = sel;
  const len = monthLength(y, m);
  const start = monthStart(y, m);
  const offset = new Date(start).getUTCDay();
  const adMonths = en ? AD_MONTHS_EN : AD_MONTHS_NE;
  const bsMonths = en ? BS_MONTHS_EN : BS_MONTHS_NE;

  const step = (by: number) => {
    const i = y * 12 + m + by;
    const ny = Math.floor(i / 12), nm = i % 12;
    if (ny < 2080 || ny > 2090) return;
    setSel({ y: ny, m: nm, d: ny === ty && nm === tm ? td : 1 });
  };

  const a1 = new Date(start);
  const a2 = new Date(start + (len - 1) * DAY);

  // Events of this month
  const monthEvents: { d: number; en: string; ne: string; h: boolean }[] = [];
  for (let d = 1; d <= len; d++) eventsOn(y, m, d).forEach((e) => monthEvents.push({ d, ...e }));

  // Chosen day
  const dayTime = start + (sel.d - 1) * DAY;
  const p = panchangaAt(dayTime);
  const sun = sunTimes(dayTime);
  const adDay = new Date(dayTime);
  const dayEvents = eventsOn(y, m, sel.d);
  const rows: [string, string][] = [
    [t("Tithi", "तिथि"), tithiWithPaksha(p.t, lang)],
    [t("Nakshatra", "नक्षत्र"), (en ? NAKSHATRA_EN : NAKSHATRA_NE)[p.n]],
    [t("Yog", "योग"), (en ? YOG_EN : YOG_NE)[p.y]],
    [t("Karana", "करण"), karanaName(p.k, lang)],
    [t("Sunrise", "सूर्योदय"), formatClock(sun[0], lang)],
    [t("Sunset", "सूर्यास्त"), formatClock(sun[1], lang)],
  ];

  return (
    <section id="patro-page">
      <div className="patro-header">
        <h2>{t("Nepali Patro", "नेपाली पात्रो")}</h2>
        <div className="patro-nav">
          <button className="icon-button" aria-label="Previous month" onClick={() => step(-1)}>‹</button>
          <b>
            {bsMonths[m]} {n(y)}
            <small>{adMonths[a1.getUTCMonth()]} – {adMonths[a2.getUTCMonth()]} {n(a2.getUTCFullYear())}</small>
          </b>
          <button className="icon-button" aria-label="Next month" onClick={() => step(1)}>›</button>
          <button className="btn" onClick={() => setSel({ y: ty, m: tm, d: td })}>{t("Today", "आज")}</button>
        </div>
      </div>

      <div className="patro-layout">
        <div>
          <div className="patro-calendar">
            <div className="patro-grid">
              {(en ? WEEKDAY_SHORT_EN : WEEKDAY_SHORT_NE).map((w, i) => <b key={w} className={i === 6 ? "is-saturday" : undefined}>{w}</b>)}
              {Array.from({ length: offset }, (_, i) => <span key={"e" + i} className="patro-day is-empty" />)}
              {Array.from({ length: len }, (_, i) => {
                const d = i + 1;
                const time = start + i * DAY;
                const ev = eventsOn(y, m, d);
                const holiday = (offset + d - 1) % 7 === 6 || ev.some((x) => x.h);
                const isToday = y === ty && m === tm && d === td;
                const cls = "patro-day" + (holiday ? " is-holiday" : "") + (isToday ? " is-today" : "") + (d === sel.d ? " is-selected" : "");
                return (
                  <button key={d} className={cls} onClick={() => setSel({ ...sel, d })}>
                    <span className="patro-day-bs">{n(d)}</span>
                    <span className="patro-day-ad">{n(new Date(time).getUTCDate())}</span>
                    <span className="patro-day-tithi">{tithiName(panchangaAt(time).t, lang)}</span>
                    {ev.length > 0 && <i />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="patro-events">
            <h3>{t("Events this month", "यो महिनाका पर्व")}</h3>
            {monthEvents.length
              ? monthEvents.map((e, i) => (
                  <div key={i} className={e.h ? "is-holiday" : undefined}>
                    <b>{n(e.d)} {bsMonths[m]}</b> — {en ? e.en : e.ne}
                  </div>
                ))
              : y === 2083
                ? t("No events this month.", "यो महिना कुनै पर्व छैन।")
                : t("Event data is added for 2083 only.", "पर्वको डेटा २०८३ का लागि मात्र थपिएको छ।")}
          </div>
        </div>

        <aside className="patro-day-detail">
          <h3>{n(sel.d)} {bsMonths[m]} {n(y)}</h3>
          <div className="detail-subtitle">
            {(en ? WEEKDAY_LONG_EN : WEEKDAY_LONG_NE)[adDay.getUTCDay()]} · {n(adDay.getUTCDate())} {adMonths[adDay.getUTCMonth()]} {n(adDay.getUTCFullYear())}
          </div>
          <div className="panchanga-list">
            {rows.map(([label, value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}
          </div>
          <div style={{ marginTop: 12 }}>
            {dayEvents.length
              ? dayEvents.map((e, i) => (
                  <div className="event-item" key={i}>{en ? e.en : e.ne}{e.h && <small>{t("Holiday", "बिदा")}</small>}</div>
                ))
              : <div className="event-item">{t("No events on this day.", "यो दिन कुनै पर्व छैन।")}</div>}
          </div>
          <div className="form-note">{t("Panchanga is calculated for Kathmandu at sunrise. Sample only.", "पञ्चाङ्ग काठमाडौंको सूर्योदयका लागि गणना गरिएको हो। नमूना मात्र।")}</div>
        </aside>
      </div>
    </section>
  );
}
