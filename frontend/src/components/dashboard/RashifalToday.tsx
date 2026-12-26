import { SIGN_GLYPHS, SIGN_NAMES } from "../../data/zodiac.ts";
import { rashifalFor } from "../../data/rashifal.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";

/** 12 small cards, one line of forecast for each sign. Tap a card to read about the sign. */
export default function RashifalToday() {
  const { t, lang } = usePrefs();
  const { openModal } = useUI();
  const dayNumber = Math.floor(Date.now() / 864e5);
  return (
    <section className="dashboard-section" id="rashifal-section">
      <h3 className="dashboard-title">{t("Today's rashifal", "आजको राशिफल")}</h3>
      <p className="dashboard-section-note">{t("A short forecast for every sign. Tap a card to know more about the sign.", "हरेक राशिको छोटो फल। राशिबारे थप जान्न कार्डमा थिच्नुहोस्।")}</p>
      <div className="rashifal-grid">
        {SIGN_NAMES.map((name, i) => (
          <button className="rashifal-card" key={name[0]} onClick={() => openModal("sign", i)}>
            <span className="rashifal-glyph">{SIGN_GLYPHS[i]}{"︎"}</span>
            <b>{name[lang === "en" ? 0 : 1]}</b>
            <small>{rashifalFor(i, dayNumber)[lang]}</small>
          </button>
        ))}
      </div>
      <div className="form-note">{t("Sample text for the preview.", "प्रिभ्युका लागि नमूना पाठ।")}</div>
    </section>
  );
}
