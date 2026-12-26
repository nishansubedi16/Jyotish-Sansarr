import { useState } from "react";
import { usePrefs } from "../../store/PrefsContext.tsx";
import Modal from "../common/Modal.tsx";

export default function PrintModal() {
  const { t } = usePrefs();
  const [paid, setPaid] = useState(false);
  return (
    <Modal>
      <h3>{t("Print your kundali", "कुण्डली प्रिन्ट गर्नुहोस्")}</h3>
      <p style={{ color: "var(--muted)" }}>
        {t("Printing your kundali costs Rs 250. Generate your kundali first, then print it.", "कुण्डली प्रिन्ट गर्न रु २५० लाग्छ। पहिले कुण्डली बनाउनुहोस्, त्यसपछि प्रिन्ट गर्नुहोस्।")}
      </p>
      <div className="form-actions">
        <span />
        <button className="btn btn-primary" onClick={() => setPaid(true)}>{t("Pay Rs 250", "रु २५० तिर्नुहोस्")}</button>
      </div>
      {paid && <div className="success-message is-active">{t("Demo: after payment, the print page opens.", "डेमो: भुक्तानीपछि प्रिन्ट पेज खुल्छ।")}</div>}
    </Modal>
  );
}
