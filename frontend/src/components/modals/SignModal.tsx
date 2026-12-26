import { SIGN_DESCRIPTIONS, SIGN_ELEMENTS, SIGN_GLYPHS, SIGN_NAMES, SIGN_RULERS, SIGN_VEDIC_NAMES } from "../../data/zodiac.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import Modal from "../common/Modal.tsx";

/** Details of the zodiac sign that was tapped on the dial. payload = sign number 0-11 */
export default function SignModal() {
  const { lang } = usePrefs();
  const { payload } = useUI();
  const i = Number(payload);
  const en = lang === "en";
  const s = SIGN_NAMES[i];
  const title = en ? SIGN_VEDIC_NAMES[i] + " (" + s[0] + ")" : s[1];
  return (
    <Modal>
      <div className="sign-symbol">{SIGN_GLYPHS[i]}{"︎"}</div>
      <h3>{title}</h3>
      <div className="sign-meta">
        {en
          ? "Ruling planet: " + SIGN_RULERS[i][0] + " · Element: " + SIGN_ELEMENTS[i % 4][0]
          : "स्वामी ग्रह: " + SIGN_RULERS[i][1] + " · तत्त्व: " + SIGN_ELEMENTS[i % 4][1]}
      </div>
      <p>{SIGN_DESCRIPTIONS[i][en ? 0 : 1]}</p>
      <div className="form-note">{en ? "Sample text for the preview." : "प्रिभ्युका लागि नमूना पाठ।"}</div>
    </Modal>
  );
}
