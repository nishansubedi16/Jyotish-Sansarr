import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { appointmentApi } from "../../services/services.ts";
import type { Appointment } from "../../types/api.ts";
import { MANTRAS } from "../../data/mantras.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import { todayTimings } from "../../utils/muhurta.ts";
import { fetchSunTimes } from "../../utils/sunApi.ts";
import { digits } from "../../utils/format.ts";
import { formatClock } from "../../utils/time.ts";

/** "Today's timings and mantra": auspicious timings, then mantra of the day and the next appointment */
export default function TodayForYou() {
  const { t, lang } = usePrefs();
  const { openModal } = useUI();
  const navigate = useNavigate();
  const en = lang === "en";
  const [appt, setAppt] = useState<Appointment | null>(null);
  const [copied, setCopied] = useState(false);
  const [sun, setSun] = useState<[number, number] | null>(null); // real sunrise and sunset, when the service answers

  useEffect(() => {
    fetchSunTimes().then(setSun);
  }, []);

  useEffect(() => {
    appointmentApi
      .mine()
      .then((l) => {
        const today = new Date().toISOString().slice(0, 10);
        const next = l.filter((a) => a.status !== "cancelled" && a.date >= today).sort((a, b) => (a.date + a.slot).localeCompare(b.date + b.slot))[0];
        setAppt(next || null);
      })
      .catch(() => undefined);
  }, []);

  const tm = todayTimings(sun ?? undefined);
  const mantra = MANTRAS[tm.weekday % MANTRAS.length];
  const range = (r: [number, number]) => formatClock(r[0], lang) + " – " + formatClock(r[1], lang);
  const timings = [
    { name: t("Rahu Kaal", "राहु काल"), time: range(tm.rahu), note: t("Avoid starting new work", "नयाँ काम सुरु नगर्नुहोस्"), tone: "avoid" },
    { name: t("Abhijit Muhurta", "अभिजित मुहूर्त"), time: range(tm.abhijit), note: t("Auspicious for any work", "जुनसुकै कामका लागि शुभ"), tone: "good" },
    { name: t("Brahma Muhurta", "ब्रह्म मुहूर्त"), time: range(tm.brahma), note: t("Best for prayer and study", "पूजा र अध्ययनका लागि उत्तम"), tone: "good" },
  ];

  const copy = () => {
    try {
      navigator.clipboard.writeText(mantra.sanskrit).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }).catch(() => undefined);
    } catch {
      /* copy is not available in this browser */
    }
  };

  const apptDate = appt ? new Date(appt.date + "T00:00:00").toLocaleDateString(en ? "en-GB" : "ne-NP", { weekday: "short", day: "numeric", month: "short" }) : "";

  return (
    <section className="dashboard-section" id="timings-section">
      <h3 className="dashboard-title">{t("Today's timings and mantra", "आजको समय र मन्त्र")}</h3>
      <p className="dashboard-section-note">{sun ? t("Auspicious timings for today, worked out from today's sunrise and sunset in Kathmandu (source: Open-Meteo).", "काठमाडौंको आजको सूर्योदय र सूर्यास्तका आधारमा गरिएको शुभ समय (स्रोत: Open-Meteo)।") : t("Auspicious timings for today, worked out from sunrise and sunset in Kathmandu.", "काठमाडौंको सूर्योदय र सूर्यास्तका आधारमा गरिएको आजको शुभ समय।")}</p>

      <div className="timing-grid">
        {timings.map((x) => (
          <div className={"timing-tile is-" + x.tone} key={x.name}>
            <div><small>{x.name}</small><b>{x.time}</b><span>{x.note}</span></div>
          </div>
        ))}
      </div>

      <div className="day-grid">
        <article className="activity-card" id="mantra-card">
          <small>{t("Mantra of the day", "आजको मन्त्र")} · {mantra.deity[lang]}</small>
          <h4 className="mantra-text">{mantra.sanskrit}</h4>
          <p className="mantra-roman">{mantra.roman}</p>
          <p>{mantra.meaning[lang]}</p>
          <div className="dashboard-buttons">
            <button className="btn" onClick={copy}>{copied ? t("Copied ✓", "प्रतिलिपि भयो ✓") : t("Copy mantra", "मन्त्र प्रतिलिपि गर्नुहोस्")}</button>
          </div>
        </article>

        <article className="activity-card">
          <small>{t("Upcoming appointment", "आगामी अपोइन्टमेन्ट")}</small>
          {appt ? (
            <>
              <h4>{apptDate}</h4>
              <p>{digits(appt.slot, lang)} · {appt.type === "video" ? t("Video call", "भिडियो कल") : t("Text chat", "टेक्स्ट च्याट")}</p>
              <div className="chip-list"><span className="chip">{appt.status === "confirmed" ? t("Confirmed", "पुष्टि भयो") : t("Pending", "प्रतीक्षामा")}</span></div>
              <div className="dashboard-buttons">
                <button className="btn" onClick={() => openModal("appointment")}>{t("Book another", "अर्को लिनुहोस्")}</button>
              </div>
            </>
          ) : (
            <>
              <h4>{t("No appointment yet", "अहिलेसम्म अपोइन्टमेन्ट छैन")}</h4>
              <p>{t("Talk to an astrologer face to face. Pick a day and time that suits you.", "ज्योतिषसँग प्रत्यक्ष कुरा गर्नुहोस्। आफूलाई मिल्ने दिन र समय छान्नुहोस्।")}</p>
              <div className="dashboard-buttons">
                <button className="btn btn-primary" onClick={() => openModal("appointment")}>{t("Take appointment", "अपोइन्टमेन्ट लिनुहोस्")}</button>
              </div>
            </>
          )}
        </article>
      </div>
    </section>
  );
}
