import { useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../services/services.ts";
import { useCart } from "../store/CartContext.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";
import { rs } from "../utils/format.ts";

/** Books in the cart and a demo checkout */
export default function Cart() {
  const { t, lang, n } = usePrefs();
  const { lines, total, setQty, remove, clear } = useCart();
  const [error, setError] = useState("");
  const [orderId, setOrderId] = useState("");
  const [busy, setBusy] = useState(false);
  const money = (v: number) => t(rs(v, "en"), rs(v, "ne"));

  async function checkout() {
    setError("");
    setBusy(true);
    try {
      const o = await orderApi.create(lines.map((l) => ({ bookId: l.id, qty: l.qty })));
      setOrderId(o._id);
      clear();
    } catch (x) {
      setError((x as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="cart-page">
      <h2>{t("Your cart", "तपाईंको कार्ट")}</h2>

      {orderId && (
        <div className="success-message is-active">
          {t("Order placed. Your order number is #", "अर्डर गरियो। तपाईंको अर्डर नम्बर #")}{n(orderId)}. <Link to="/account/orders">{t("See your orders →", "आफ्ना अर्डर हेर्नुहोस् →")}</Link>
        </div>
      )}

      {!lines.length && !orderId && (
        <p className="section-subtitle">
          {t("Your cart is empty.", "तपाईंको कार्ट खाली छ।")} <Link to="/books">{t("Browse books →", "पुस्तकहरू हेर्नुहोस् →")}</Link>
        </p>
      )}

      {lines.map((l) => (
        <div className="cart-line" key={l.id}>
          <div className="cart-line-info">
            <b>{lang === "en" ? l.titleEn : l.titleNe}</b>
            <span>{money(l.price)}</span>
          </div>
          <div className="cart-line-qty">
            <button className="icon-button" aria-label="Less" onClick={() => setQty(l.id, l.qty - 1)}>−</button>
            <b>{n(l.qty)}</b>
            <button className="icon-button" aria-label="More" onClick={() => setQty(l.id, l.qty + 1)}>+</button>
          </div>
          <b className="cart-line-total">{money(l.price * l.qty)}</b>
          <button className="link-button" onClick={() => remove(l.id)}>{t("Remove", "हटाउनुहोस्")}</button>
        </div>
      ))}

      {lines.length > 0 && (
        <div className="cart-summary">
          <div><span>{t("Total", "जम्मा")}</span><b>{money(total)}</b></div>
          <button className="btn btn-primary" disabled={busy} onClick={checkout}>{t("Place order", "अर्डर गर्नुहोस्")}</button>
          <div className="form-note form-error" style={{ color: "#b3261e", fontWeight: 500 }}>{error}</div>
          <div className="form-note">{t("Demo: payment is skipped here.", "डेमो: यहाँ भुक्तानी छुटाइएको छ।")}</div>
        </div>
      )}
    </section>
  );
}
