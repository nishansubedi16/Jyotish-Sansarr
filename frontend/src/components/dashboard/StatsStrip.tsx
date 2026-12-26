import { useEffect, useState } from "react";
import { kundaliApi, orderApi } from "../../services/services.ts";
import { useCart } from "../../store/CartContext.tsx";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useNavigate } from "react-router-dom";

/** Birth-chart (kundali) icon: the classic North Indian chart, a square with diagonals and an inner diamond */
function KundaliIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="26" height="26" rx="2" />
      <path d="M3 3 29 29M29 3 3 29" />
      <path d="M16 3 29 16 16 29 3 16Z" />
    </svg>
  );
}

/** Orders icon: a simple parcel box */
function OrdersIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M16 3 28 9v14l-12 6L4 23V9Z" />
      <path d="M4 9l12 6 12-6M16 15v14" />
      <path d="M10 6l12 6" />
    </svg>
  );
}

/** Cart icon: a simple shopping cart */
function CartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d="M3 5h4l3.2 15.5a1 1 0 0 0 1 .8h13.4a1 1 0 0 0 1-.76L28 11H8.2" />
      <circle cx="12" cy="26" r="2" />
      <circle cx="24" cy="26" r="2" />
    </svg>
  );
}

/** Three small tiles: saved kundalis, orders, items in cart */
export default function StatsStrip() {
  const { t, n } = usePrefs();
  const navigate = useNavigate();
  const { count } = useCart();
  const [kundalis, setKundalis] = useState(0);
  const [orders, setOrders] = useState(0);

  useEffect(() => {
    kundaliApi.mine().then((l) => setKundalis(l.length)).catch(() => undefined);
    orderApi.mine().then((l) => setOrders(l.length)).catch(() => undefined);
  }, []);

  const tiles = [
    { icon: <KundaliIcon />, value: n(kundalis), label: t("Saved kundalis", "सुरक्षित कुण्डली"), path: "/account/kundalis", description: t("Open saved kundalis", "सुरक्षित कुण्डली खोल्नुहोस्") },
    { icon: <OrdersIcon />, value: n(orders), label: t("Orders", "अर्डरहरू"), path: "/account/orders", description: t("Open your orders", "आफ्ना अर्डर खोल्नुहोस्") },
    { icon: <CartIcon />, value: n(count), label: t("Items in cart", "कार्टमा सामान"), path: "/cart", description: t("Open shopping cart", "किनमेल कार्ट खोल्नुहोस्") },
  ];

  return (
    <div className="stats-strip">
      {tiles.map((x) => (
        <button
          className="stats-tile"
          key={x.path}
          type="button"
          onClick={() => navigate(x.path)}
          aria-label={`${x.description}: ${x.value}`}
        >
          <i>{x.icon}</i>
          <div><b>{x.value}</b><span>{x.label}</span></div>
        </button>
      ))}
    </div>
  );
}
