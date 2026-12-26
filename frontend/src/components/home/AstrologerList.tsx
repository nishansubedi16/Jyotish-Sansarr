import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { astrologerApi } from "../../api/services.ts";
import type { PublicAstrologer } from "../../api/types.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";

export default function AstrologerList() {
  const { t } = usePrefs();
  const [rows, setRows] = useState<PublicAstrologer[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { let live = true; astrologerApi.approved().then(data => { if (live) setRows(data); }).catch(() => { if (live) setRows([]); }).finally(() => { if (live) setLoading(false); }); return () => { live = false; }; }, []);
  return (
    <section id="astrologers-section" className="home-feature-section">
      <div className="home-section-heading"><span className="home-section-kicker">{t("PERSONALISED GUIDANCE", "व्यक्तिगत मार्गदर्शन")}</span><h2>{t("Meet our astrologers", "हाम्रा ज्योतिषहरूलाई चिन्नुहोस्")}</h2><p className="section-subtitle">{t("Connect with approved astrologers and find guidance that feels right for you.", "स्वीकृत ज्योतिषीसँग जोडिनुहोस् र आफूलाई उपयुक्त मार्गदर्शन पाउनुहोस्।")}</p></div>
      {loading ? <p className="home-loading">{t("Loading approved astrologers…", "स्वीकृत ज्योतिषीहरू लोड हुँदैछन्…")}</p> : rows.length ? <div className="home-astrologer-grid">{rows.slice(0,3).map(a => <article className="home-astrologer-card" key={a.id}><div className="home-astrologer-photo">{a.profilePhoto ? <img src={a.profilePhoto} alt={a.name}/> : <span>✦</span>}</div><div className="home-astrologer-copy"><span className="home-verified">✦ {t("APPROVED ASTROLOGER", "स्वीकृत ज्योतिषी")}</span><h3>{a.name}</h3><p className="home-astro-experience">{a.yearsExperience ?? 0} {t("years of experience", "वर्षको अनुभव")}</p><p>{a.biography || t("Personalised guidance through Jyotish Sansar.", "ज्योतिष संसारमार्फत व्यक्तिगत मार्गदर्शन।")}</p><div className="chip-list">{(a.expertise || "").split(",").filter(Boolean).slice(0,2).map(x=><span className="chip" key={x}>{x.trim()}</span>)}</div><Link className="home-text-link" to={`/consultation/${a.id}`}>{t("Explore profile", "प्रोफाइल हेर्नुहोस्")} →</Link></div></article>)}</div> : <div className="home-empty-state"><span>✦</span><h3>{t("A trusted guide is on the way", "विश्वसनीय ज्योतिषी चाँडै उपलब्ध हुनेछन्")}</h3><p>{t("Our approved astrologer profiles will appear here as soon as they are ready.", "स्वीकृत ज्योतिषीका प्रोफाइल तयार भएपछि यहाँ देखिनेछन्।")}</p></div>}
      <div className="home-section-action"><Link className="btn btn-primary" to="/consultation">{t("Explore consultations", "परामर्श हेर्नुहोस्")} →</Link></div>
    </section>
  );
}
