import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { kundaliApi } from "../../services/services.ts";
import type { SavedKundali } from "../../types/api.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";

function summary(r: SavedKundali["result"], en: boolean): string {
  if (!r) return "";
  const a = [r.lagna, r.moonSign, r.nakshatra].filter(Boolean);
  return en
    ? "Lagna " + a[0].en + " · Moon " + (a[1] || a[0]).en + (a[2] ? " · " + a[2].en : "")
    : "लग्न " + a[0].ne + " · चन्द्र " + (a[1] || a[0]).ne + (a[2] ? " · " + a[2].ne : "");
}

/** Kundalis the person has saved */
export default function SavedKundalis() {
  const { t, lang } = usePrefs();
  const navigate = useNavigate();
  const [list, setList] = useState<SavedKundali[]>([]);
  const en = lang === "en";

  const load = () => kundaliApi.mine().then(setList).catch(() => undefined);
  useEffect(() => {
    load();
  }, []);

  return (
    <section id="saved-kundalis-page">
      <h2>{t("Your kundalis", "तपाईंका कुण्डलीहरू")}</h2>
      <p className="section-subtitle">{t("Kundalis you saved appear here.", "तपाईंले सुरक्षित गरेका कुण्डली यहाँ देखिन्छन्।")}</p>
      <div>
        {list.length === 0 && (
          <p className="section-subtitle">{t("You have not saved any kundali yet.", "तपाईंले अहिलेसम्म कुनै कुण्डली सुरक्षित गर्नुभएको छैन।")}</p>
        )}
        {list.map((k) => (
          <div className="saved-kundali" key={k._id}>
            <div>
              <b>{k.name}</b>
              <div className="saved-kundali-detail">{[k.dob, k.tob, k.place].join(" · ")}</div>
              <div className="saved-kundali-detail">{summary(k.result, en)}</div>
            </div>
            <div className="button-group">
              <button className="btn" onClick={() => navigate("/kundali", { state: { saved: k } })}>{en ? "Open" : "खोल्नुहोस्"}</button>
              <button className="btn" onClick={() => kundaliApi.remove(k._id).then(load).catch(() => undefined)}>{en ? "Delete" : "हटाउनुहोस्"}</button>
            </div>
          </div>
        ))}
      </div>
      <button className="btn btn-primary" onClick={() => navigate("/kundali")}>{t("+ Generate new kundali", "+ नयाँ कुण्डली बनाउनुहोस्")}</button>
    </section>
  );
}
