import { Link } from "react-router-dom";
import { usePrefs } from "../store/PrefsContext.tsx";

export default function NotFound() {
  const { t } = usePrefs();
  return (
    <section style={{ paddingTop: 120, textAlign: "center" }}>
      <h2>{t("Page not found", "पेज फेला परेन")}</h2>
      <p className="section-subtitle">{t("The page you are looking for does not exist.", "तपाईंले खोजेको पेज अवस्थित छैन।")}</p>
      <Link className="btn btn-primary" to="/">{t("Go to Home", "गृहपृष्ठमा जानुहोस्")}</Link>
    </section>
  );
}
