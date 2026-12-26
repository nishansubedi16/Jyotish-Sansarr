import PlanCard from "../components/premium/PlanCard.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";
import { PLANS, usePremium } from "../store/PremiumContext.tsx";
import { useUI } from "../store/UIContext.tsx";
import { BENEFITS, FAQ, FREE_FEATURES, MONTHLY_FEATURES, YEARLY_FEATURES } from "../data/premiumContent.ts";
import { formatDate } from "../utils/dates.ts";
import { rs } from "../utils/format.ts";
import type { PlanId } from "../types/api.ts";

const priceText = (id: PlanId) => ({ en: rs(PLANS[id].price, "en"), ne: rs(PLANS[id].price, "ne") });

/** Go Premium: plans, what you get, questions */
export default function Premium() {
  const { t, lang } = usePrefs();
  const { subscription, isPremium, cancel } = usePremium();
  const { requireAuth, openModal } = useUI();
  const current = isPremium ? subscription?.plan : undefined;

  const chooseButton = (id: PlanId) => {
    const mine = current === id;
    return (
      <button
        className="btn btn-primary plan-choose"
        disabled={mine}
        onClick={() => requireAuth(() => openModal("premium", id))}
      >
        {mine
          ? t("Your current plan", "तपाईंको हालको योजना")
          : id === "monthly" ? t("Choose Monthly", "मासिक योजना रोज्नुहोस्") : t("Choose Yearly", "वार्षिक योजना रोज्नुहोस्")}
      </button>
    );
  };

  return (
    <section id="premium-page">
      <div className="premium-hero">
        <span className="premium-eyebrow">{t("Jyotish Sansar Premium", "ज्योतिष संसार प्रिमियम")}</span>
        <h2>{t("Go Premium", "प्रिमियम लिनुहोस्")}</h2>
        <p className="section-subtitle">
          {t("Unlock your full kundali, priority appointments and more. Every rupee we receive goes to the care of Gau Mata.", "पूर्ण कुण्डली, प्राथमिकतामा अपोइन्टमेन्ट र अरू सुविधा पाउनुहोस्। हामीले प्राप्त गर्ने हरेक रुपैयाँ गौ माताको सेवामा जान्छ।")}
        </p>
      </div>

      {isPremium && subscription && (
        <div className="premium-status">
          {t("You are a Premium member · ", "तपाईं प्रिमियम सदस्य हुनुहुन्छ · ")}
          {PLANS[subscription.plan][lang]} {t("plan · valid until ", "योजना · मान्य मिति ")}
          {formatDate(new Date(subscription.endsAt), lang)}
          {subscription.status === "active" && (
            <button className="link-button" style={{ marginLeft: 12 }} onClick={() => cancel()}>{t("Cancel plan", "योजना रद्द गर्नुहोस्")}</button>
          )}
          {subscription.status === "cancelled" && <span> · {t("Cancelled, active until the date above", "रद्द गरिएको, माथिको मितिसम्म चालू")}</span>}
        </div>
      )}

      <div className="premium-plans">
        <PlanCard
          name={{ en: "Free", ne: "निःशुल्क" }}
          price={{ en: "Rs 0", ne: "रु ०" }}
          note={{ en: "Always free", ne: "सधैँ निःशुल्क" }}
          features={FREE_FEATURES}
          action={
            <button className="btn" disabled>
              {isPremium ? t("Included in Premium", "प्रिमियममा समावेश") : t("Your current plan", "तपाईंको हालको योजना")}
            </button>
          }
        />
        <PlanCard
          name={{ en: "Monthly", ne: "मासिक" }}
          price={priceText("monthly")}
          period={{ en: "/ month", ne: "/ महिना" }}
          note={{ en: "Cancel any time", ne: "जुनसुकै बेला रद्द गर्न सकिन्छ" }}
          features={MONTHLY_FEATURES}
          action={chooseButton("monthly")}
        />
        <PlanCard
          featured
          badge={{ en: "Best value", ne: "सबैभन्दा राम्रो मूल्य" }}
          name={{ en: "Yearly", ne: "वार्षिक" }}
          price={priceText("yearly")}
          period={{ en: "/ year", ne: "/ वर्ष" }}
          note={{ en: "Rs 208 a month · Save 30%", ne: "रु २०८ प्रति महिना · ३०% बचत" }}
          features={YEARLY_FEATURES}
          action={chooseButton("yearly")}
        />
      </div>

      <div className="premium-benefits">
        <h2>{t("What you get", "तपाईंले के पाउनुहुन्छ")}</h2>
        <p className="section-subtitle">{t("Everything in Premium, in one place.", "प्रिमियमका सबै सुविधा एकै ठाउँमा।")}</p>
        <div className="benefit-grid">
          {BENEFITS.map((x) => (
            <div className="benefit-card" key={x.title.en}>
              <span className="benefit-icon">{x.icon}</span>
              <h3>{x.title[lang]}</h3>
              <p>{t(x.text.en, x.text.ne)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="premium-faq">
        <h2>{t("Questions", "प्रश्नहरू")}</h2>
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
