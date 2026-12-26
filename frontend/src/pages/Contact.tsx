import { useState } from "react";
import type { FormEvent } from "react";
import { contactApi } from "../services/services.ts";
import type { ContactSubject } from "../services/services.ts";
import { useAuth } from "../store/AuthContext.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";

const SUBJECTS: { value: ContactSubject; label: { en: string; ne: string } }[] = [
  { value: "general", label: { en: "General question", ne: "सामान्य प्रश्न" } },
  { value: "consultation", label: { en: "Consultation or appointment", ne: "परामर्श वा अपोइन्टमेन्ट" } },
  { value: "kundali", label: { en: "Kundali", ne: "कुण्डली" } },
  { value: "books", label: { en: "Books and orders", ne: "पुस्तक र अर्डर" } },
  { value: "premium", label: { en: "Premium", ne: "प्रिमियम" } },
  { value: "feedback", label: { en: "Feedback or suggestion", ne: "प्रतिक्रिया वा सुझाव" } },
];

const FAQ = [
  {
    q: { en: "How do I take an appointment with an astrologer?", ne: "ज्योतिषसँग अपोइन्टमेन्ट कसरी लिने?" },
    a: { en: "Log in, open Consultation, choose an astrologer and press “Take appointment”. Pick a day and time that suits you.", ne: "लगइन गर्नुहोस्, परामर्श खोल्नुहोस्, ज्योतिष छान्नुहोस् र “अपोइन्टमेन्ट लिनुहोस्” थिच्नुहोस्। आफूलाई मिल्ने दिन र समय छान्नुहोस्।" },
  },
  {
    q: { en: "How soon will you reply to my message?", ne: "मेरो सन्देशको जवाफ कति चाँडो आउँछ?" },
    a: { en: "We usually reply by email within one to two working days.", ne: "हामी सामान्यतया एकदेखि दुई कार्यदिनभित्र इमेलमा जवाफ दिन्छौं।" },
  },
  {
    q: { en: "Is my information kept private?", ne: "मेरो जानकारी गोप्य रहन्छ?" },
    a: { en: "Yes. Your birth details and messages are never sold. Read our Privacy policy for the details.", ne: "रहन्छ। तपाईंका जन्म विवरण र सन्देश कहिल्यै बेचिँदैनन्। थप जानकारीका लागि गोपनीयता नीति पढ्नुहोस्।" },
  },
  {
    q: { en: "I have a problem with my book order. What should I do?", ne: "पुस्तक अर्डरमा समस्या भयो भने के गर्ने?" },
    a: { en: "Choose “Books and orders” in the form and tell us your order details. We will look into it right away.", ne: "फारममा “पुस्तक र अर्डर” छान्नुहोस् र अर्डरको विवरण लेख्नुहोस्। हामी तुरुन्तै हेर्नेछौं।" },
  },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Contact us: how to reach us, a message form that is saved on the server, and quick answers */
export default function Contact() {
  const { t, lang } = usePrefs();
  const { user } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [subject, setSubject] = useState<ContactSubject>("general");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) return setError(t("Please enter your name.", "कृपया आफ्नो नाम लेख्नुहोस्।"));
    if (!EMAIL.test(email.trim())) return setError(t("Please enter a valid email address.", "कृपया मान्य इमेल ठेगाना लेख्नुहोस्।"));
    if (message.trim().length < 10) return setError(t("Please write at least 10 characters in your message.", "कृपया सन्देशमा कम्तीमा १० अक्षर लेख्नुहोस्।"));
    setBusy(true);
    try {
      await contactApi.send({ name: name.trim(), email: email.trim(), subject, message: message.trim() });
      setDone(true);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error && err.message && err.message !== "Failed to fetch"
        ? err.message
        : t("We could not send your message. Please try again in a moment.", "हामीले तपाईंको सन्देश पठाउन सकेनौं। कृपया केही बेरपछि फेरि प्रयास गर्नुहोस्।"));
    } finally {
      setBusy(false);
    }
  };

  const info = [
    { icon: "📍", title: t("Visit us", "भेट्न आउनुहोस्"), lines: [t("Kathmandu, Nepal", "काठमाडौँ, नेपाल")] },
    { icon: "📞", title: t("Call us", "फोन गर्नुहोस्"), lines: ["+977 98XXXXXXXX"] },
    { icon: "✉️", title: t("Email us", "इमेल गर्नुहोस्"), lines: ["info@example.com"] },
    { icon: "🕘", title: t("Working hours", "कार्य समय"), lines: [t("Sunday to Friday", "आइतबारदेखि शुक्रबार"), t("10:00 AM – 6:00 PM (Nepal time)", "बिहान १०:०० – साँझ ६:०० (नेपाली समय)")] },
  ];

  return (
    <section id="contact-page">
      <div className="contact-intro">
        <h2>{t("Need a hand? Get in touch", "केही सहयोग चाहियो? हामीलाई सम्पर्क गर्नुहोस्")}</h2>
        <p>{t("Questions about your kundali, booking or order? Send us a message and we will reply by email.", "कुण्डली, बुकिङ वा अर्डरबारे केही सोध्नुछ? हामीलाई सन्देश पठाउनुहोस्, इमेलमार्फत जवाफ दिनेछौं।")}</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          {info.map((x) => (
            <article className="contact-info-card" key={x.title}>
              <i aria-hidden="true">{x.icon}</i>
              <div>
                <h4>{x.title}</h4>
                {x.lines.map((l) => <p key={l}>{l}</p>)}
              </div>
            </article>
          ))}
        </div>

        <form className="contact-form" onSubmit={submit} noValidate>
          {done ? (
            <div className="contact-done">
              <h3>{t("Thank you!", "धन्यवाद!")}</h3>
              <p>{t("We have received your message and will reply by email soon.", "हामीले तपाईंको सन्देश पायौं र छिट्टै इमेलमा जवाफ दिनेछौं।")}</p>
              <button type="button" className="btn" onClick={() => setDone(false)}>{t("Send another message", "अर्को सन्देश पठाउनुहोस्")}</button>
            </div>
          ) : (
            <>
              <h3>{t("Send us a message", "हामीलाई सन्देश पठाउनुहोस्")}</h3>
              <div className="contact-row">
                <div>
                  <label htmlFor="contact-name">{t("Your name", "तपाईंको नाम")}</label>
                  <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="contact-email">{t("Email address", "इमेल ठेगाना")}</label>
                  <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={150} autoComplete="email" />
                </div>
              </div>
              <label htmlFor="contact-subject">{t("Subject", "विषय")}</label>
              <select id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value as ContactSubject)}>
                {SUBJECTS.map((s) => <option key={s.value} value={s.value}>{s.label[lang]}</option>)}
              </select>
              <label htmlFor="contact-message">{t("Your message", "तपाईंको सन्देश")}</label>
              <textarea id="contact-message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} />
              {error && <div className="contact-error" role="alert">{error}</div>}
              <div className="form-actions">
                <span className="contact-count">{message.length}/2000</span>
                <button type="submit" className="btn btn-primary" disabled={busy}>{busy ? t("Sending…", "पठाउँदै…") : t("Send message", "सन्देश पठाउनुहोस्")}</button>
              </div>
            </>
          )}
        </form>
      </div>

      <div className="contact-faq">
        <h3>{t("Quick answers", "छिटो जवाफ")}</h3>
        {FAQ.map((f) => (
          <details key={f.q.en}>
            <summary>{f.q[lang]}</summary>
            <p>{f.a[lang]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
