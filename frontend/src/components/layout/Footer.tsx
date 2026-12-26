import { useNavigate } from "react-router-dom";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";

/** Footer on every page: about + trust points, Services, Tools, Company (About us, Contact, Privacy policy) and Contact */
export default function Footer() {
  const { t } = usePrefs();
  const { requireAuth } = useUI();
  const navigate = useNavigate();

  /** A link that needs a login first */
  const go = (to: string) => () => requireAuth(() => navigate(to));

  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div className="footer-about">
          <div className="footer-logo">{t("Jyotish Sansar", "ज्योतिष संसार")}</div>
          <p>{t("Astrology, kundali and books for you and your family.", "तपाईं र तपाईंको परिवारका लागि ज्योतिष, कुण्डली र पुस्तक।")}</p>
          <ul className="footer-trust">
            <li>{t("Private and confidential", "गोप्य र सुरक्षित")}</li>
            <li>{t("Verified astrologers", "प्रमाणित ज्योतिषीहरू")}</li>
            <li>{t("Secure payments", "सुरक्षित भुक्तानी")}</li>
          </ul>
        </div>

        <div>
          <h4>{t("Services", "सेवाहरू")}</h4>
          <button className="footer-link" onClick={go("/consultation")}>{t("Consultation", "परामर्श")}</button>
          <button className="footer-link" onClick={go("/kundali")}>{t("Kundali report", "कुण्डली रिपोर्ट")}</button>
          <button className="footer-link" onClick={go("/books")}>{t("Books", "पुस्तकहरू")}</button>
        </div>

        <div>
          <h4>{t("Tools", "उपकरणहरू")}</h4>
          <button className="footer-link" onClick={go("/patro")}>{t("Nepali Patro", "नेपाली पात्रो")}</button>
          <button className="footer-link" onClick={go("/dashboard#rashifal-section")}>{t("Rashifal", "राशिफल")}</button>
          <button className="footer-link" onClick={go("/dashboard#timings-section")}>{t("Auspicious timings", "शुभ समय")}</button>
          <button className="footer-link" onClick={go("/dashboard#mantra-card")}>{t("Mantra of the day", "आजको मन्त्र")}</button>
        </div>

        <div>
          <h4>{t("Company", "कम्पनी")}</h4>
          <button className="footer-link" onClick={() => navigate("/about")}>{t("About us", "हाम्रो बारेमा")}</button>
          <button className="footer-link" onClick={() => navigate("/contact")}>{t("Contact us", "सम्पर्क गर्नुहोस्")}</button>
          <button className="footer-link" onClick={() => navigate("/privacy")}>{t("Privacy policy", "गोपनीयता नीति")}</button>
        </div>

        <div>
          <h4>{t("Contact", "सम्पर्क")}</h4>
          <p className="footer-contact">
            <span>{t("Kathmandu, Nepal", "काठमाडौँ, नेपाल")}</span>
            <span>+977 98XXXXXXXX</span>
            <span>info@example.com</span>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>{t("© 2026 Jyotish Sansar. Preview design only, sample text.", "© २०२६ ज्योतिष संसार। डिजाइन नमूना मात्र, नमूना पाठ।")}</span>
        <span className="footer-astrologer">
          {t("Are you an astrologer?", "के तपाईं ज्योतिषी हुनुहुन्छ?")}{" "}
          <a className="footer-link inline" href={`${import.meta.env.VITE_ADMIN_ASTROLOGER_URL || "http://localhost:5174"}/login`}>{t("Astrologer login", "ज्योतिषी लगइन")}</a>
          {" · "}
          <button className="footer-link inline" onClick={() => navigate("/astrologer/register")}>{t("Astrologer registration", "ज्योतिषी दर्ता")}</button>
        </span>
      </div>
    </footer>
  );
}
