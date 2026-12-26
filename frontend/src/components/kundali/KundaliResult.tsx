import type { KundaliResult as Result } from "../../types/api.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";

const DETAILS: [string, string][] = [
  ["Planet positions", "ग्रह स्थिति"], ["Dasha", "दशा"], ["Yogas", "योग"],
  ["Doshas", "दोष"], ["Remedies", "उपाय"], ["Yearly prediction", "वार्षिक फल"],
];

interface Props {
  name: string;
  info: string;
  result: Result;
  unlocked: boolean;
  isPremium: boolean;
  savedMessage: string;
  saved: boolean;
  onSave: () => void;
  onPrint: () => void;
  onUnlock: () => void;
}

/** Short summary, locked full details and the save/print buttons */
export default function KundaliResult({ name, info, result, unlocked, isPremium, savedMessage, saved, onSave, onUnlock }: Props) {
  const { t, lang } = usePrefs();
  return (
    <div className="kundali-result is-active">
      <div className="result-header">
        <h3>{t("Your kundali", "तपाईंको कुण्डली")}</h3>
        <div className="button-group">
          <button className="btn btn-primary" disabled={saved} onClick={onSave}>{t("Save your kundali", "कुण्डली सुरक्षित गर्नुहोस्")}</button>
        </div>
      </div>
      <div className="form-note" style={{ margin: "0 0 6px", color: "var(--gold-d)", fontWeight: 500 }}>{savedMessage}</div>
      <div className="detail-subtitle">{name} · {info}</div>
      <div className="result-summary">
        <b>{t("Short summary (free)", "छोटो सारांश (निःशुल्क)")}</b>
        <dl>
          <dt>{t("Lagna", "लग्न")}</dt><dd>{result.lagna[lang]}</dd>
          <dt>{t("Moon sign", "चन्द्र राशि")}</dt><dd>{result.moonSign[lang]}</dd>
          <dt>{t("Nakshatra", "नक्षत्र")}</dt><dd>{result.nakshatra[lang]}</dd>
        </dl>
      </div>
      {!unlocked && (
        <div className="result-locked">
          <b>{t("Full detailed kundali", "पूर्ण विस्तृत कुण्डली")}</b>
          <p style={{ margin: "4px 0 12px", color: "var(--muted)" }}>{t("Planet positions, dasha, yogas, doshas, remedies and yearly prediction.", "ग्रह स्थिति, दशा, योग, दोष, उपाय र वार्षिक फल।")}</p>
          <button className="btn btn-primary" onClick={onUnlock}>{t("Unlock and print your kundali", "कुण्डली अनलक गरी प्रिन्ट गर्नुहोस्")}</button>
          <div className="form-note">{t("Demo: payment is skipped here.", "डेमो: यहाँ भुक्तानी छुटाइएको छ।")}</div>
        </div>
      )}
      {unlocked && (
        <div className="result-details is-active">
          {isPremium && <div><b>{t("Premium: full details are included in your plan.", "प्रिमियम: पूर्ण विवरण तपाईंको योजनामै समावेश छ।")}</b></div>}
          {DETAILS.map(([en, ne]) => (
            <div key={en}>
              <b>{t(en, ne)}</b>
              <span>{t("Detailed sample text appears here. The real app shows several paragraphs.", "यहाँ विस्तृत नमूना विवरण देखिन्छ। वास्तविक एपमा धेरै अनुच्छेद हुन्छन्।")}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
