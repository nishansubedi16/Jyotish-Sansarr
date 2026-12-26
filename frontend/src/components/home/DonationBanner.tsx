import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";

export default function DonationBanner() {
  const { t } = usePrefs();
  const { openModal } = useUI();
  return (
    <section id="donation-section">
      <div className="donation-banner">
        <span className="donation-icon">🐄</span>
        <div>
          <h2>{t("Every rupee we receive is donated to Gau Mata", "हामीले प्राप्त गर्ने हरेक रुपैयाँ गौ माताको सेवामा दान गरिन्छ")}</h2>
          <p>{t("All payments made on this site for kundali, printing and consultation go to the care of Gau Mata.", "यस साइटमा कुण्डली, प्रिन्ट र परामर्शका लागि गरिएका सबै भुक्तानी गौ माताको सेवामा जान्छन्।")}</p>
          <button className="donation-link" onClick={() => openModal("donate")}>{t("You can also donate →", "तपाईं पनि दान गर्न सक्नुहुन्छ →")}</button>
        </div>
      </div>
    </section>
  );
}
