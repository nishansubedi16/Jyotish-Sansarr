import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../../services/services.ts";
import type { Order } from "../../types/api.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { formatDate } from "../../utils/dates.ts";
import { rs } from "../../utils/format.ts";

/** Shows the signed-in user's orders returned by GET /api/orders/mine. */
export default function Orders() {
  const { t, lang, n } = usePrefs();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;
    orderApi.mine()
      .then((result) => { if (active) setOrders(result.slice().sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())); })
      .catch(() => { if (active) { setHasError(true); setOrders([]); } });
    return () => { active = false; };
  }, []);

  const statusLabel = (status: string) => {
    const labels: Record<string, [string, string]> = {
      placed: ["Placed", "अर्डर गरिएको"],
      pending: ["Pending", "प्रतीक्षामा"],
      confirmed: ["Confirmed", "पुष्टि भएको"],
      shipped: ["Shipped", "पठाइएको"],
      delivered: ["Delivered", "डेलिभर भएको"],
      cancelled: ["Cancelled", "रद्द गरिएको"],
    };
    const pair = labels[status.toLowerCase()];
    return pair ? pair[lang === "en" ? 0 : 1] : status;
  };

  return (
    <main id="orders-page" className="orders-page-wrap">
      <div className="orders-page-heading">
        <div>
          <span className="orders-eyebrow">{t("YOUR ACCOUNT", "तपाईंको खाता")}</span>
          <h1>{t("My Orders", "मेरा अर्डरहरू")}</h1>
          <p className="section-subtitle">{t("Your complete order history, with the newest orders shown first.", "तपाईंका सबै अर्डरहरू, नयाँ अर्डर सबैभन्दा पहिले।")}</p>{orders !== null && !hasError && <span className="orders-count">{n(orders.length)} {t("total orders", "जम्मा अर्डर")}</span>}
        </div>
        <Link className="btn" to="/books">{t("Browse books", "पुस्तकहरू हेर्नुहोस्")}</Link>
      </div>

      {orders === null && (
        <div className="orders-state" role="status">{t("Loading your orders…", "तपाईंका अर्डरहरू लोड हुँदैछन्…")}</div>
      )}

      {hasError && (
        <div className="orders-state orders-error" role="alert">
          <b>{t("We couldn't load your orders.", "तपाईंका अर्डरहरू लोड गर्न सकिएन।")}</b>
          <p>{t("Please check your connection and try refreshing the page.", "कृपया इन्टरनेट जडान जाँच गरी पृष्ठ फेरि खोल्नुहोस्।")}</p>
        </div>
      )}

      {orders !== null && !hasError && orders.length === 0 && (
        <div className="orders-state orders-empty">
          <div className="orders-empty-icon" aria-hidden="true">📦</div>
          <h2>{t("No orders yet", "अहिलेसम्म कुनै अर्डर छैन")}</h2>
          <p>{t("Your book orders will appear here after you place an order.", "पुस्तक अर्डर गरेपछि ती यहाँ देखिनेछन्।")}</p>
          <Link className="btn btn-primary" to="/books">{t("Explore books", "पुस्तकहरू हेर्नुहोस्")}</Link>
        </div>
      )}

      {orders?.map((order) => (
        <article className="order-card" key={order._id}>
          <div className="order-head">
            <div>
              <span className="orders-eyebrow">{t("ORDER", "अर्डर")}</span>
              <h2>#{n(order._id)}</h2>
            </div>
            <div className="order-meta">
              <span className={`order-status status-${order.status.toLowerCase()}`}>{statusLabel(order.status)}</span>
              <time dateTime={order.createdAt}>{formatDate(new Date(order.createdAt), lang)}</time>
            </div>
          </div>
          <div className="orders-items-heading">{t("Items", "सामानहरू")} · {n(order.items.reduce((sum, item) => sum + item.qty, 0))}</div>
          {order.items.map((item, index) => (
            <div className="order-line" key={`${item.book ?? item.title.en}-${index}`}>
              <div className="order-item-title">
                <b>{item.title[lang] || item.title.en}</b>
                <small>{t("Quantity", "परिमाण")}: {n(item.qty)} × {t(rs(item.price, "en"), rs(item.price, "ne"))}</small>
              </div>
              <span>{t(rs(item.price * item.qty, "en"), rs(item.price * item.qty, "ne"))}</span>
            </div>
          ))}
          <div className="order-line order-total">
            <span>{t("Order total", "कुल जम्मा")}</span>
            <b>{t(rs(order.total, "en"), rs(order.total, "ne"))}</b>
          </div>
        </article>
      ))}
    </main>
  );
}
