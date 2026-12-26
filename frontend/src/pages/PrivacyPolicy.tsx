import { usePrefs } from "../store/PrefsContext.tsx";

interface Section {
  title: { en: string; ne: string };
  /** One entry per paragraph */
  body: { en: string; ne: string }[];
  /** Optional bullet points */
  points?: { en: string; ne: string }[];
}

const SECTIONS: Section[] = [
  {
    title: { en: "Information we collect", ne: "हामीले संकलन गर्ने जानकारी" },
    body: [{ en: "We only collect what we need to give you our services:", ne: "हामी सेवा दिन आवश्यक पर्ने जानकारी मात्र संकलन गर्छौं:" }],
    points: [
      { en: "Account details: your name, email address and a password (stored in a protected, encrypted form).", ne: "खाता विवरण: तपाईंको नाम, इमेल ठेगाना र पासवर्ड (सुरक्षित, इन्क्रिप्ट गरिएको रूपमा राखिन्छ)।" },
      { en: "Birth details you enter for a kundali: date, time and place of birth.", ne: "कुण्डलीका लागि तपाईंले राख्ने जन्म विवरण: जन्म मिति, समय र स्थान।" },
      { en: "Orders and appointments: the books you order, delivery details and the appointment slots you book.", ne: "अर्डर र अपोइन्टमेन्ट: तपाईंले मगाएका पुस्तक, डेलिभरी विवरण र लिएका अपोइन्टमेन्ट समय।" },
      { en: "Your questions to astrologers and any messages you send us.", ne: "ज्योतिषलाई सोधिएका प्रश्न र तपाईंले हामीलाई पठाएका सन्देशहरू।" },
    ],
  },
  {
    title: { en: "How we use your information", ne: "हामी जानकारी कसरी प्रयोग गर्छौं" },
    body: [{ en: "We use your information only to run the site and serve you:", ne: "हामी तपाईंको जानकारी साइट चलाउन र तपाईंलाई सेवा दिन मात्र प्रयोग गर्छौं:" }],
    points: [
      { en: "to create your account and keep you signed in;", ne: "तपाईंको खाता बनाउन र लगइन राख्न;" },
      { en: "to prepare your kundali and save it to your account;", ne: "तपाईंको कुण्डली तयार गर्न र खातामा सुरक्षित गर्न;" },
      { en: "to process book orders and confirm appointments;", ne: "पुस्तक अर्डर प्रक्रिया गर्न र अपोइन्टमेन्ट पुष्टि गर्न;" },
      { en: "to reply to your questions and send important notices about your account.", ne: "तपाईंका प्रश्नको जवाफ दिन र खातासम्बन्धी महत्त्वपूर्ण सूचना पठाउन।" },
    ],
  },
  {
    title: { en: "Sharing your information", ne: "जानकारी साझा गर्ने बारे" },
    body: [
      { en: "We do not sell your personal information. We share it only when it is needed to serve you, for example with the astrologer you choose to consult, or with a delivery partner for your book order. We may also share it if the law requires us to.", ne: "हामी तपाईंको व्यक्तिगत जानकारी बेच्दैनौं। सेवा दिन आवश्यक परेमा मात्र साझा गर्छौं, जस्तै तपाईंले छानेको ज्योतिष वा पुस्तक पुर्‍याउने डेलिभरी साझेदारसँग। कानुनले माग गरेमा पनि जानकारी दिनुपर्ने हुन सक्छ।" },
    ],
  },
  {
    title: { en: "Keeping your information safe", ne: "जानकारीको सुरक्षा" },
    body: [
      { en: "Passwords are stored in an encrypted form and your data is kept on a protected database. We take sensible steps to guard against loss, misuse and unauthorised access. No online service can promise complete security, so please keep your password private.", ne: "पासवर्ड इन्क्रिप्ट गरिएको रूपमा राखिन्छ र तपाईंको डेटा सुरक्षित डेटाबेसमा रहन्छ। हामी हानि, दुरुपयोग र अनधिकृत पहुँचबाट जोगाउन उचित उपाय अपनाउँछौं। कुनै पनि अनलाइन सेवाले पूर्ण सुरक्षाको वाचा गर्न सक्दैन, त्यसैले आफ्नो पासवर्ड गोप्य राख्नुहोस्।" },
    ],
  },
  {
    title: { en: "Cookies and browser storage", ne: "कुकी र ब्राउजर भण्डारण" },
    body: [
      { en: "We use your browser's storage only to keep you signed in, remember your language and currency choice and hold the items in your cart. We do not use it to track you across other websites.", ne: "हामी ब्राउजरको भण्डारण तपाईंलाई लगइन राख्न, तपाईंको भाषा र मुद्राको छनोट सम्झन र कार्टका सामान राख्न मात्र प्रयोग गर्छौं। अन्य वेबसाइटहरूमा तपाईंलाई पछ्याउन प्रयोग गर्दैनौं।" },
    ],
  },
  {
    title: { en: "Your choices and rights", ne: "तपाईंका अधिकार र छनोट" },
    body: [{ en: "You are in control of your information. You can:", ne: "तपाईंको जानकारीमा नियन्त्रण तपाईंकै हुन्छ। तपाईं:" }],
    points: [
      { en: "see and update your account details;", ne: "आफ्नो खाता विवरण हेर्न र सच्याउन सक्नुहुन्छ;" },
      { en: "ask us for a copy of your data;", ne: "आफ्नो डेटाको प्रतिलिपि माग्न सक्नुहुन्छ;" },
      { en: "ask us to delete your account and the kundalis saved in it.", ne: "आफ्नो खाता र त्यसमा सुरक्षित कुण्डलीहरू मेटाउन अनुरोध गर्न सक्नुहुन्छ।" },
    ],
  },
  {
    title: { en: "Children", ne: "बालबालिका" },
    body: [
      { en: "Our site is meant for adults. If you add a child's birth details to prepare a kundali, please do so as a parent or guardian.", ne: "हाम्रो साइट वयस्कहरूका लागि हो। बच्चाको कुण्डली बनाउन उसको जन्म विवरण राख्दा कृपया अभिभावकको रूपमा राख्नुहोस्।" },
    ],
  },
  {
    title: { en: "Changes to this policy", ne: "यो नीतिमा परिवर्तन" },
    body: [
      { en: "We may update this policy from time to time. When we do, we will change the date at the top of this page. If a change is important, we will also let you know on the site.", ne: "हामी यो नीति समय समयमा परिमार्जन गर्न सक्छौं। त्यसो गर्दा यस पृष्ठको माथिको मिति बदलिन्छ। महत्त्वपूर्ण परिवर्तन भए साइटमा पनि जानकारी दिनेछौं।" },
    ],
  },
  {
    title: { en: "Contact us", ne: "हामीलाई सम्पर्क गर्नुहोस्" },
    body: [
      { en: "If you have a question about this policy or about your information, write to us at info@example.com or visit us in Kathmandu, Nepal.", ne: "यो नीति वा तपाईंको जानकारीबारे प्रश्न भए info@example.com मा लेख्नुहोस् वा काठमाडौँ, नेपालमा भेट्नुहोस्।" },
    ],
  },
];

/** Privacy policy: what we collect, why, who sees it and what the user can do */
export default function PrivacyPolicy() {
  const { t, lang } = usePrefs();
  return (
    <section id="privacy-policy-page">
      <h2>{t("Privacy policy", "गोपनीयता नीति")}</h2>
      <p className="privacy-updated">{t("Last updated: 17 November 2026", "अन्तिम अद्यावधिक: २०२६ नोभेम्बर १७")}</p>
      <p className="privacy-lead">
        {t(
          "Your birth details and your questions are personal. This page explains in plain words what we collect, why we collect it and what you can do about it.",
          "तपाईंका जन्म विवरण र प्रश्नहरू व्यक्तिगत हुन्। यस पृष्ठमा हामी के संकलन गर्छौं, किन गर्छौं र तपाईं के गर्न सक्नुहुन्छ भन्ने कुरा सरल भाषामा बताइएको छ।",
        )}
      </p>

      {SECTIONS.map((s, i) => (
        <div className="privacy-section" key={s.title.en}>
          <h3>{i + 1}. {s.title[lang]}</h3>
          {s.body.map((p) => <p key={p.en}>{p[lang]}</p>)}
          {s.points && <ul>{s.points.map((p) => <li key={p.en}>{p[lang]}</li>)}</ul>}
        </div>
      ))}
    </section>
  );
}
