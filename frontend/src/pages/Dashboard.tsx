import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../store/AuthContext.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";
import { useUI } from "../store/UIContext.tsx";
import FeaturedAstrologers from "../components/dashboard/FeaturedAstrologers.tsx";
import PremiumBanner from "../components/dashboard/PremiumBanner.tsx";
import RashifalToday from "../components/dashboard/RashifalToday.tsx";
import TodayForYou from "../components/dashboard/TodayForYou.tsx";
import StatsStrip from "../components/dashboard/StatsStrip.tsx";
import { describeToday } from "../utils/today.ts";
import { orderApi, appointmentApi } from "../services/services.ts";
import type { Order, Appointment } from "../types/api.ts";

/** First page after login */
export default function Dashboard() {
  const { user } = useAuth();
  const { t, lang } = usePrefs();
  const { openModal } = useUI();
  const navigate = useNavigate();
  const today = describeToday(lang);
  const name = user?.name || "";
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [activityLoading, setActivityLoading] = useState(true);
  const [activityError, setActivityError] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([orderApi.mine(), appointmentApi.mine()])
      .then(([orders, appointments]) => {
        if (!active) return;
        setRecentOrders(orders);
        setRecentAppointments(appointments);
      })
      .catch(() => { if (active) setActivityError(true); })
      .finally(() => { if (active) setActivityLoading(false); });
    return () => { active = false; };
  }, []);

  const recentActivity = useMemo(() => [
    ...recentOrders.map(order => ({
      key: `order-${order._id}`, kind: "order" as const,
      title: `${t("Book order", "पुस्तक अर्डर")} #${order._id}`,
      detail: `${order.items.reduce((sum, item) => sum + item.qty, 0)} ${t("item(s)", "वटा सामान")} · Rs ${order.total}`,
      status: order.status, date: order.createdAt, href: "/account/orders",
    })),
    ...recentAppointments.map(booking => ({
      key: `booking-${booking._id}`, kind: "booking" as const,
      title: t("Consultation booking", "परामर्श बुकिङ"),
      detail: `${booking.astrologerName || t("Astrologer", "ज्योतिषी")} · ${booking.date} · ${booking.slot}`,
      status: booking.status, date: `${booking.date}T${booking.slot || "00:00"}:00`, href: "/account/appointments",
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5), [recentOrders, recentAppointments, t]);

  const formatActivityDate = (value: string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(lang === "ne" ? "ne-NP" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <main id="dashboard-page">
      <div className="dashboard-wrap">
        <div className="dashboard-header">
          <div className="dashboard-welcome">
            <div className="dashboard-avatar">{name.charAt(0).toUpperCase()}</div>
            <div><small>{t("Namaste 🙏", "नमस्ते 🙏")}</small><h2>{name}</h2></div>
          </div>
          <div className="dashboard-date"><b>{today.bsLine}</b><span>{today.weekdayTithi}</span></div>
        </div>

        <StatsStrip />

        <div className="dashboard-grid">
          <div>
            <div className="dashboard-card">
              <h3>{t("Start with your birth chart", "आफ्नो जन्मकुण्डलीबाट सुरु गर्नुहोस्")}</h3>
              <p>{t("Add your birth details once and your rashi, nakshatra and dasha show up here every day.", "जन्म विवरण एक पटक राख्नुहोस्, तपाईंको राशि, नक्षत्र र दशा यहाँ हरेक दिन देखिन्छ।")}</p>
              <div className="dashboard-buttons">
                <button className="btn btn-primary" onClick={() => navigate("/kundali")}>{t("+ Generate new kundali", "+ नयाँ कुण्डली बनाउनुहोस्")}</button>
                <button className="btn" onClick={() => navigate("/account/kundalis")}>{t("See your kundali", "तपाईंको कुण्डली हेर्नुहोस्")}</button>
              </div>
            </div>
            <h3 className="dashboard-title">{t("Your services", "तपाईंका सेवाहरू")}</h3>
            <div className="dashboard-services">
              <button className="btn" onClick={() => openModal("ask")}>{t("Ask the astrologer", "ज्योतिषलाई सोध्नुहोस्")}</button>
              <button className="btn" onClick={() => openModal("appointment")}>{t("Take appointment", "अपोइन्टमेन्ट लिनुहोस्")}</button>
              <button className="btn" onClick={() => navigate("/account/appointments")}>{t("My consultations / booking status", "मेरा परामर्शहरू / बुकिङ स्थिति")}</button>
              <button className="btn" onClick={() => openModal("print")}>{t("Print your kundali · Rs 250", "कुण्डली प्रिन्ट गर्नुहोस् · रु २५०")}</button>
              <button className="btn" onClick={() => navigate("/premium")}>{t("Go Premium", "प्रिमियम लिनुहोस्")}</button>
            </div>
          </div>

          <div className="dashboard-card">
            <h3>{t("Today's Panchanga", "आजको पञ्चाङ्ग")}</h3>
            <div className="panchanga-list">
              <div><span>{t("Tithi", "तिथि")}</span><b>{today.tithi}</b></div>
              <div><span>{t("Nakshatra", "नक्षत्र")}</span><b>{today.nakshatra}</b></div>
              <div><span>{t("Yog", "योग")}</span><b>{today.yog}</b></div>
              <div><span>{t("Karana", "करण")}</span><b>{today.karana}</b></div>
            </div>
            <div className="sun-times"><span>{today.sunrise}</span><span>{today.sunset}</span></div>
            <div style={{ marginTop: 14 }}>
              <button className="btn" onClick={() => navigate("/patro")}>{t("View full Patro →", "पूरा पात्रो हेर्नुहोस् →")}</button>
            </div>
          </div>
        </div>

        <section className="dashboard-activity-grid dashboard-activity-single" aria-label="Your recent account activity">
          <div className="dashboard-activity-panel">
            <div className="dashboard-activity-heading"><div><span className="dashboard-activity-kicker">{t("YOUR JOURNEY", "तपाईंको यात्रा")}</span><h3>{t("Recent activity", "हालका गतिविधिहरू")}</h3><p>{t("Your latest orders and consultation bookings in one place.", "तपाईंका पछिल्ला अर्डर र परामर्श बुकिङ एउटै ठाउँमा।")}</p></div><Link to="/account/orders">{t("View orders", "अर्डर हेर्नुहोस्")} →</Link></div>
            {activityLoading ? <p className="dashboard-activity-empty">{t("Loading your activity…", "गतिविधि लोड हुँदैछ…")}</p> : activityError ? <p className="dashboard-activity-empty">{t("We couldn't load recent activity. Please refresh the page.", "गतिविधि लोड भएन। कृपया पृष्ठ रिफ्रेस गर्नुहोस्।")}</p> : recentActivity.length ? recentActivity.map(item => <Link className="dashboard-activity-row" to={item.href} key={item.key}><span className="dashboard-activity-icon">{item.kind === "order" ? "▤" : "✦"}</span><span className="dashboard-activity-copy"><b>{item.title}</b><small>{item.detail} · {formatActivityDate(item.date)}</small></span><span className={`dashboard-activity-status status-${item.status.toLowerCase()}`}>{item.status}</span></Link>) : <p className="dashboard-activity-empty">{t("Your orders and consultation bookings will appear here as you use Jyotish Sansar.", "तपाईंले सेवा प्रयोग गर्न थालेपछि अर्डर र परामर्श यहाँ देखिनेछन्।")}</p>}
          </div>
        </section>

        <RashifalToday />
        <FeaturedAstrologers />
        <TodayForYou />
        <PremiumBanner />
      </div>
    </main>
  );
}
