import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { astrologerApi } from "../api/services.ts";
import type { PublicAstrologer } from "../api/types.ts";
import { usePrefs } from "../store/PrefsContext.tsx";
import { useUI } from "../store/UIContext.tsx";

export default function AstrologerDetail() {
  const { slug } = useParams();
  const { t } = usePrefs();
  const { openModal, requireAuth } = useUI();
  const [astrologer, setAstrologer] = useState<PublicAstrologer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    astrologerApi.approved()
      .then((list) => {
        if (active) setAstrologer(list.find((item) => String(item.id) === String(slug)) || null);
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unable to load profile");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  if (loading) {
    return <main id="astrologer-profile-page"><div className="profile-state">{t("Loading astrologer profile…", "ज्योतिषीको प्रोफाइल लोड हुँदैछ…")}</div></main>;
  }

  if (error || !astrologer) {
    return (
      <main id="astrologer-profile-page">
        <Link className="profile-back" to="/consultation">← {t("Back to astrologers", "ज्योतिषीहरूमा फर्कनुहोस्")}</Link>
        <div className="profile-state" role="alert">{error || t("This astrologer profile is unavailable.", "यो ज्योतिषी प्रोफाइल उपलब्ध छैन।")}</div>
      </main>
    );
  }

  const a = astrologer;
  const expertise = (a.expertise || "").split(",").map((item) => item.trim()).filter(Boolean);

  return (
    <main id="astrologer-profile-page">
      <Link className="profile-back" to="/consultation">← {t("All astrologers", "सबै ज्योतिषीहरू")}</Link>

      <article className="astrologer-detail-card">
        <div className="astrologer-detail-photo-wrap">
          <div className="astrologer-detail-photo">
            {a.profilePhoto ? <img src={a.profilePhoto} alt={`${a.name} profile`} /> : <span aria-hidden="true">✦</span>}
          </div>
          <div className="profile-photo-caption">{t("Jyotish Sansar astrologer", "ज्योतिष संसारका ज्योतिषी")}</div>
        </div>

        <div className="astrologer-detail-content">
          <span className="profile-approved"><span aria-hidden="true">✓</span> {t("Approved astrologer", "स्वीकृत ज्योतिषी")}</span>
          <h1>{a.name}</h1>
          <p className="profile-intro">
            {a.biography || t(
              "Available for personalised astrology consultation through Jyotish Sansar. Explore their areas of expertise and book a consultation when you are ready.",
              "ज्योतिष संसारमार्फत व्यक्तिगत ज्योतिष परामर्शका लागि उपलब्ध। आफ्नो परामर्श बुक गर्न सक्नुहुन्छ।"
            )}
          </p>

          <div className="profile-facts" aria-label={t("Astrologer information", "ज्योतिषीको जानकारी")}>
            <div className="profile-fact">
              <span className="profile-fact-label">{t("Experience", "अनुभव")}</span>
              <strong>{a.yearsExperience != null ? `${a.yearsExperience}+ years` : "—"}</strong>
            </div>
            <div className="profile-fact">
              <span className="profile-fact-label">{t("Consultation fee", "परामर्श शुल्क")}</span>
              <strong>{a.consultationFee != null ? `NPR ${Number(a.consultationFee).toLocaleString()}` : "Contact for fee"}</strong>
            </div>
            <div className="profile-fact">
              <span className="profile-fact-label">{t("Languages", "भाषाहरू")}</span>
              <strong>{a.languages || "—"}</strong>
            </div>
          </div>

          <section className="profile-expertise">
            <h2>{t("Areas of expertise", "विशेषज्ञताका क्षेत्रहरू")}</h2>
            {expertise.length ? (
              <div className="profile-expertise-list">{expertise.map((item) => <span className="profile-expertise-chip" key={item}>{item}</span>)}</div>
            ) : <p className="profile-muted">{t("Expertise details have not been added yet.", "विशेषज्ञताको विवरण उपलब्ध छैन।")}</p>}
          </section>

          <div className="profile-actions">
            <button className="btn btn-primary" onClick={() => requireAuth(() => openModal("appointment", { astrologerId: a.id }))}>
              {t("Book a consultation", "परामर्श बुक गर्नुहोस्")}
            </button>
            <Link className="btn profile-secondary-btn" to="/account/appointments">{t("My booking status", "मेरो बुकिङ स्थिति")}</Link>
          </div>
          <p className="profile-privacy-note">{t("Your consultation request and personal details are handled privately.", "तपाईंको परामर्श अनुरोध र व्यक्तिगत विवरण गोप्य राखिन्छ।")}</p>
        </div>
      </article>
    </main>
  );
}
