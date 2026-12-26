import { SIGN_GLYPHS, SIGN_NAMES, SIGN_VEDIC_NAMES } from "../../data/zodiac.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";

/** The circle of 12 signs. Tap one to read about it. */
export default function ZodiacDial() {
  const { lang, t } = usePrefs();
  const { openModal } = useUI();
  const en = lang === "en";
  return (
    <div className="zodiac-dial" role="group" aria-label="Zodiac signs">
      <div className="zodiac-ring" />
      <div className="zodiac-ring-inner" />
      <div className="zodiac-center">
        <span className="zodiac-sun">☉</span>
        <b>{t("Tap your sign", "आफ्नो राशि छान्नुहोस्")}</b>
      </div>
      {SIGN_NAMES.map((s, i) => {
        const a = ((i * 30 - 90) * Math.PI) / 180;
        return (
          <button
            key={i}
            className="zodiac-sign"
            style={{ left: (50 + 39 * Math.cos(a)).toFixed(2) + "%", top: (50 + 39 * Math.sin(a)).toFixed(2) + "%" }}
            aria-label={en ? SIGN_VEDIC_NAMES[i] + " (" + s[0] + ")" : s[1]}
            onClick={() => openModal("sign", i)}
          >
            <b>{SIGN_GLYPHS[i]}{"︎"}</b>
            {en ? SIGN_VEDIC_NAMES[i] : s[1]}
          </button>
        );
      })}
    </div>
  );
}
