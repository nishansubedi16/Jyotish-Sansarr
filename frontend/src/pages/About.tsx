import { useNavigate } from "react-router-dom";
import { usePrefs } from "../store/PrefsContext.tsx";
import { useUI } from "../store/UIContext.tsx";

const WHAT_WE_DO = [
  {
    title: { en: "Kundali", ne: "कुण्डली" },
    text: { en: "See your lagna, moon sign and nakshatra in one birth chart, with a simple explanation.", ne: "तपाईंको लग्न, चन्द्र राशि र नक्षत्रसहितको स्पष्ट जन्मकुण्डली, सरल भाषामा।" },
  },
  {
    title: { en: "Consultation", ne: "परामर्श" },
    text: { en: "Have a question? Speak with an astrologer or book a time for a consultation.", ne: "अनुभवी ज्योतिषीसँग कुरा गर्नुहोस्, प्रश्न सोध्नुहोस् वा आफूलाई मिल्ने समयमा अपोइन्टमेन्ट लिनुहोस्।" },
  },
  {
    title: { en: "Nepali Patro", ne: "नेपाली पात्रो" },
    text: { en: "Check Nepali dates, tithi, nakshatra and the daily panchanga.", ne: "तिथि, नक्षत्र र दैनिक पञ्चाङ्गसहितको विक्रम संवत् पात्रो एकै ठाउँमा।" },
  },
  {
    title: { en: "Books", ne: "पुस्तकहरू" },
    text: { en: "Browse books about Vedic astrology and Nepali traditions, and order the ones you need.", ne: "वैदिक ज्योतिष र नेपाली परम्परासम्बन्धी भरपर्दा पुस्तकहरू, तपाईंको घरमै।" },
  },
];

const VALUES = [
  {
    title: { en: "Honest guidance", ne: "इमानदार मार्गदर्शन" },
    text: { en: "We explain a kundali as clearly as we can. It can offer guidance, but it cannot make decisions for you.", ne: "कुण्डलीले के भन्न सक्छ र के सक्दैन भनेर हामी खुलस्त बताउँछौं। ज्योतिष निर्णयका लागि मार्गदर्शन हो, वाचा होइन।" },
  },
  {
    title: { en: "Your privacy", ne: "तपाईंको गोपनीयता" },
    text: { en: "Your birth details and questions belong to you. We do not sell this information.", ne: "तपाईंका जन्म विवरण र प्रश्नहरू व्यक्तिगत हुन्। हामी तिनलाई गोप्य राख्छौं र कहिल्यै बेच्दैनौं।" },
  },
  {
    title: { en: "Rooted in tradition", ne: "परम्परामा आधारित" },
    text: { en: "We draw on Vedic astrology and the Nepali calendar, while keeping explanations easy to follow.", ne: "हाम्रो सामग्री वैदिक परम्परा र पुस्तौंदेखि परिवारले भरोसा गरेको नेपाली पात्रोमा आधारित छ।" },
  },
];

/** About us: who we are, what we offer and what we stand for */
export default function About() {
  const { t, lang } = usePrefs();
  const { requireAuth } = useUI();
  const navigate = useNavigate();
  return (
    <section id="about-page">
      <div className="about-intro">
        <h2>{t("A little about Jyotish Sansar", "ज्योतिष संसारबारे")}</h2>
        <p>
          {t(
            "Jyotish Sansar is a place to explore your kundali, speak with astrologers and check the Nepali calendar. You can use the site in either English or Nepali.",
            "ज्योतिष संसारले वैदिक ज्योतिषलाई तपाईंको फोन र परिवारसम्म ल्याउँछ। तपाईंको कुण्डली बुझ्न, भरपर्दा ज्योतिषीसँग कुरा गर्न र नेपाली पात्रो हेर्न, सबै कुरा एकै शान्त र सरल ठाउँमा, अङ्ग्रेजी र नेपाली दुवै भाषामा।",
          )}
        </p>
      </div>

      <div className="about-block">
        <h3>{t("Our mission", "हाम्रो उद्देश्य")}</h3>
        <p>
          {t(
            "Finding an astrologer or understanding a kundali can feel confusing. We want to make it easier to find information, ask questions and get guidance in language you understand.",
            "धेरै परिवारले ज्योतिषसँग परामर्श गर्न चाहन्छन्, तर कसलाई विश्वास गर्ने थाहा पाउँदैनन् वा भाषा बुझ्न गाह्रो मान्छन्। हाम्रो उद्देश्य ज्योतिषलाई स्पष्ट, इमानदार र सजिलै पुग्न सकिने बनाउनु हो, ताकि हरेक व्यक्तिले महत्त्वपूर्ण निर्णय बढी आत्मविश्वास र मनको शान्तिसाथ लिन सकून्।",
          )}
        </p>
      </div>

      <div className="about-block">
        <h3>{t("What we offer", "हामी के दिन्छौं")}</h3>
        <div className="about-grid about-grid-4">
          {WHAT_WE_DO.map((x) => (
            <article className="about-card" key={x.title.en}>
              <h4>{x.title[lang]}</h4>
              <p>{x.text[lang]}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="about-block">
        <h3>{t("What matters to us", "हाम्रा प्राथमिकता")}</h3>
        <div className="about-grid about-grid-3">
          {VALUES.map((x) => (
            <article className="about-card" key={x.title.en}>
              <h4>{x.title[lang]}</h4>
              <p>{x.text[lang]}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="about-cta">
        <div>
          <h3>{t("Start with your kundali", "आफ्नो कुण्डलीबाट सुरु गर्नुहोस्")}</h3>
          <p>{t("Add your birth details once and see your rashi, nakshatra and dasha.", "जन्म विवरण एक पटक राख्नुहोस् र आफ्नो राशि, नक्षत्र र दशा हेर्नुहोस्।")}</p>
        </div>
        <button className="btn btn-primary" onClick={() => requireAuth(() => navigate("/kundali"))}>{t("Get your kundali", "आफ्नो कुण्डली बनाउनुहोस्")}</button>
      </div>
    </section>
  );
}
