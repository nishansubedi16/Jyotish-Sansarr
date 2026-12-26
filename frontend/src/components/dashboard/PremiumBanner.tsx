import { useNavigate } from "react-router-dom";
import { usePremium } from "../../store/PremiumContext.tsx";
import { usePrefs } from "../../store/PrefsContext.tsx";

/** One wide banner that sells Premium. Hidden for people who already have Premium. */
export default function PremiumBanner() {
  const { t } = usePrefs();
  const { isPremium } = usePremium();
  const navigate = useNavigate();
  if (isPremium) return null;
  return (
    <section className="premium-banner">
      <div>
        <h3>{t("Go Premium", "प्रिमियम लिनुहोस्")}</h3>
        <p>{t("Unlimited full kundalis, priority appointments and replies within 24 hours. From Rs 299 a month.", "असीमित पूर्ण कुण्डली, प्राथमिकता अपोइन्टमेन्ट र २४ घण्टाभित्र जवाफ। मासिक रु २९९ बाट।")}</p>
      </div>
      <button className="btn btn-primary" onClick={() => navigate("/premium")}>{t("See plans", "योजनाहरू हेर्नुहोस्")}</button>
    </section>
  );
}
