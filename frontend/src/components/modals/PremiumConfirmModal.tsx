import { useState } from "react";
import { PLANS, usePremium } from "../../store/PremiumContext.tsx";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import type { PlanId } from "../../types/api.ts";
import { formatDate } from "../../utils/dates.ts";
import Modal from "../common/Modal.tsx";

/** "Confirm your Premium plan". payload = the plan id ("monthly" or "yearly") */
export default function PremiumConfirmModal() {
  const { t, lang, n } = usePrefs();
  const { payload } = useUI();
  const { subscribe } = usePremium();
  const [status, setStatus] = useState<"idle" | "paying" | "done">("idle");
  const [error, setError] = useState("");
  const id = payload as PlanId;
  const plan = PLANS[id];
  const until = new Date(Date.now() + plan.days * 864e5);

  async function pay() {
    setStatus("paying");
    setError("");
    try {
      await subscribe(id);
      setStatus("done");
    } catch (e) {
      setError((e as Error).message);
      setStatus("idle");
    }
  }

  return (
    <Modal>
      <h3>{t("Confirm your Premium plan", "आफ्नो प्रिमियम योजना पक्का गर्नुहोस्")}</h3>
      <div className="plan-summary">
        <div><span>{t("Plan", "योजना")}</span><b>{t("Premium " + plan.en, "प्रिमियम " + plan.ne)}</b></div>
        <div><span>{t("Price", "मूल्य")}</span><b>{t("Rs " + plan.price, "रु " + n(plan.price))}</b></div>
        <div><span>{t("Valid until", "मान्य मिति")}</span><b>{formatDate(until, lang)}</b></div>
      </div>
      <div className="form-actions">
        <span />
        <button className="btn btn-primary" disabled={status !== "idle"} onClick={pay}>
          {t("Pay and go Premium", "भुक्तानी गरी प्रिमियम बन्नुहोस्")}
        </button>
      </div>
      {error && <div className="form-note" style={{ color: "#b3261e", fontWeight: 500 }}>{error}</div>}
      {status === "done" && <div className="success-message is-active">{t("You are now Premium. Thank you!", "तपाईं अब प्रिमियम सदस्य हुनुभयो। धन्यवाद!")}</div>}
      <div className="form-note">{t("Demo: payment is skipped here.", "डेमो: यहाँ भुक्तानी छुटाइएको छ।")}</div>
    </Modal>
  );
}
