import { usePrefs } from "../../store/PrefsContext.tsx";

export default function WhyChooseUs() {
  const { t } = usePrefs();
  return (
    <section>
      <h2>{t("Why choose us", "हामीलाई किन रोज्ने")}</h2>
      <p className="section-subtitle">{t("What you can count on.", "तपाईंले भरोसा गर्न सक्ने कुरा।")}</p>
      <div className="why-grid">
        <div><h3>{t("Verified astrologers", "प्रमाणित ज्योतिष")}</h3><p>{t("Every astrologer is checked before joining.", "हरेक ज्योतिष जोडिनुअघि जाँचिन्छ।")}</p></div>
        <div><h3>{t("Private and safe", "गोप्य र सुरक्षित")}</h3><p>{t("Your birth details are never shared.", "तपाईंको जन्म विवरण कहिल्यै साझा गरिँदैन।")}</p></div>
        <div><h3>{t("Nepali and English", "नेपाली र अंग्रेजी")}</h3><p>{t("Use the site in the language you prefer.", "आफूलाई मन पर्ने भाषामा साइट चलाउनुहोस्।")}</p></div>
      </div>
    </section>
  );
}
