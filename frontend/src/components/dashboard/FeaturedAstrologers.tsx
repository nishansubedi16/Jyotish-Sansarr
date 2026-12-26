import { useNavigate } from "react-router-dom";
import { ASTROLOGERS } from "../../data/astrologers.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";

/** Three astrologers with a button to the Consultation page */
export default function FeaturedAstrologers() {
  const { t, lang } = usePrefs();
  const navigate = useNavigate();
  return (
    <section className="dashboard-section">
      <div className="dashboard-section-head">
        <h3 className="dashboard-title">{t("Talk to an astrologer", "ज्योतिषसँग कुरा गर्नुहोस्")}</h3>
        <button className="link-button" onClick={() => navigate("/consultation")}>{t("View all astrologers →", "सबै ज्योतिषहरू हेर्नुहोस् →")}</button>
      </div>
      <div className="featured-grid">
        {ASTROLOGERS.slice(0, 3).map((a) => (
          <article className="featured-card" key={a.key}>
            <div className="featured-icon">{a.icon}</div>
            <h4>{a.name[lang]}</h4>
            <div className="card-meta">{a.role[lang]}</div>
            <div className="chip-list">{a.chips.slice(0, 2).map((c) => <span className="chip" key={c.en}>{c[lang]}</span>)}</div>
            <button className="btn" onClick={() => navigate("/consultation")}>{t("Ask now", "अहिले सोध्नुहोस्")}</button>
          </article>
        ))}
      </div>
    </section>
  );
}
