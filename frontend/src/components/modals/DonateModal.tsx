import { useState } from "react";
import { usePrefs } from "../../store/PrefsContext.tsx";
import Modal from "../common/Modal.tsx";

export default function DonateModal() {
  const { t, lang, n } = usePrefs();
  const en = lang === "en";
  const [amount, setAmount] = useState("");
  const [msg, setMsg] = useState("");

  const donate = () => {
    const v = +amount;
    setMsg(
      v > 0
        ? en ? "Thank you! Your donation of Rs " + v + " will go to Gau Mata." : "धन्यवाद! तपाईंको रु " + n(v) + " को दान गौ माताको सेवामा जानेछ।"
        : en ? "Please enter an amount." : "कृपया रकम लेख्नुहोस्।",
    );
  };

  return (
    <Modal>
      <h3>{t("Donate to Gau Mata", "गौ माताको लागि दान")}</h3>
      <div className="donate-amounts">
        {[100, 500, 1000].map((a) => (
          <button key={a} className={"btn" + (amount === String(a) ? " is-active" : "")} onClick={() => { setAmount(String(a)); setMsg(""); }}>
            {t("Rs " + a, "रु " + n(a))}
          </button>
        ))}
      </div>
      <label>{t("Or enter an amount (Rs)", "वा रकम लेख्नुहोस् (रु)")}</label>
      <input type="number" min={1} value={amount} onChange={(e) => setAmount(e.target.value)} />
      <div className="form-actions">
        <span />
        <button className="btn btn-primary" onClick={donate}>{t("Donate", "दान गर्नुहोस्")}</button>
      </div>
      <div className="form-note" style={{ color: "var(--gold-d)", fontWeight: 500 }}>{msg}</div>
      <div className="form-note">{t("Demo: payment is skipped here.", "डेमो: यहाँ भुक्तानी छुटाइएको छ।")}</div>
    </Modal>
  );
}
