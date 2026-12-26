import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { appointmentApi } from "../../services/services.ts";
import type { Appointment } from "../../types/api.ts";

type BookingFilter = "all" | "upcoming" | "completed" | "past";

const statusText: Record<string, string> = {
  pending: "Awaiting confirmation",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  rejected: "Declined",
  completed: "Completed",
};

function formatDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

function initials(name?: string | null): string {
  if (!name) return "JS";
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
}

function statusDescription(status: Appointment["status"]): string {
  switch (status) {
    case "pending":
      return "Your request has been sent. The astrologer will review and respond to your booking.";
    case "confirmed":
      return "Your consultation is confirmed. Please be ready at the selected date and time.";
    case "completed":
      return "This consultation has been marked as completed.";
    case "rejected":
      return "The astrologer could not accept this request. You can explore another astrologer.";
    case "cancelled":
      return "This booking has been cancelled.";
    default:
      return "Your booking details and latest status are shown below.";
  }
}

export default function Appointments() {
  const [rows, setRows] = useState<Appointment[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<BookingFilter>("all");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const bookings = await appointmentApi.mine();
      setRows(bookings);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load your bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const upcoming = useMemo(
    () => rows.filter((a) => ["pending", "confirmed"].includes(a.status)).length,
    [rows],
  );
  const completed = useMemo(
    () => rows.filter((a) => a.status === "completed").length,
    [rows],
  );

  const visibleRows = useMemo(() => {
    if (filter === "upcoming") return rows.filter((a) => ["pending", "confirmed"].includes(a.status));
    if (filter === "completed") return rows.filter((a) => a.status === "completed");
    if (filter === "past") return rows.filter((a) => ["cancelled", "rejected"].includes(a.status));
    return rows;
  }, [filter, rows]);

  return (
    <main id="my-consultations-page">
      <div className="booking-hero">
        <div className="booking-hero-copy">
          <span className="eyebrow">YOUR ASTROLOGY JOURNEY</span>
          <h1>My consultations</h1>
          <p>All your astrologer appointments in one place. Follow each request, check its status and stay prepared for your consultation.</p>
        </div>
        <Link className="btn btn-primary booking-find-button" to="/consultation">
          <span aria-hidden="true">✦</span> Find an astrologer
        </Link>
      </div>

      <div className="booking-summary" aria-label="Booking summary">
        <article className="booking-stat-card">
          <span className="booking-stat-icon" aria-hidden="true">▣</span>
          <div><span className="booking-stat-label">Total bookings</span><strong>{rows.length}</strong></div>
          <span className="booking-stat-note">All requests</span>
        </article>
        <article className="booking-stat-card">
          <span className="booking-stat-icon" aria-hidden="true">◷</span>
          <div><span className="booking-stat-label">Upcoming / pending</span><strong>{upcoming}</strong></div>
          <span className="booking-stat-note">Needs attention</span>
        </article>
        <article className="booking-stat-card">
          <span className="booking-stat-icon" aria-hidden="true">✓</span>
          <div><span className="booking-stat-label">Completed</span><strong>{completed}</strong></div>
          <span className="booking-stat-note">Past consultations</span>
        </article>
      </div>

      <div className="booking-history-section">
        <div className="booking-history-heading">
          <div>
            <span className="eyebrow">YOUR APPOINTMENTS</span>
            <h2>Booking history</h2>
            <p>Review your consultation details and the latest updates from your astrologer.</p>
          </div>
          <button className="booking-refresh-button" type="button" onClick={() => void refresh()} disabled={loading}>
            <span aria-hidden="true">↻</span> {loading ? "Refreshing…" : "Refresh"}
          </button>
        </div>

        <div className="booking-filter-row" role="group" aria-label="Filter bookings">
          {([
            ["all", "All bookings"],
            ["upcoming", "Upcoming"],
            ["completed", "Completed"],
            ["past", "Cancelled / declined"],
          ] as [BookingFilter, string][]).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`booking-filter${filter === value ? " is-active" : ""}`}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <div className="booking-error-panel" role="alert">
            <span className="booking-error-icon" aria-hidden="true">!</span>
            <div>
              <strong>We couldn't load your bookings</strong>
              <p>{error}</p>
              <small>If this mentions a missing database column such as <code>Appointment.astrologerId</code>, the appointments table needs to be synchronized with the backend entity before bookings can load.</small>
            </div>
            <button type="button" onClick={() => void refresh()} disabled={loading}>Try again</button>
          </div>
        )}

        {loading ? (
          <div className="booking-loading-panel">
            <span className="booking-loader" aria-hidden="true" />
            <strong>Loading your consultations</strong>
            <p>Please wait while we retrieve your latest booking details.</p>
          </div>
        ) : !error && visibleRows.length === 0 ? (
          <div className="booking-empty-panel">
            <div className="booking-empty-art" aria-hidden="true"><span>✦</span><i>☾</i></div>
            <span className="eyebrow">{filter === "all" ? "A NEW JOURNEY AWAITS" : "NO MATCHING BOOKINGS"}</span>
            <h3>{filter === "all" ? "Your consultation journey starts here" : "No bookings in this category"}</h3>
            <p>{filter === "all"
              ? "Connect with a verified astrologer for personalised guidance. Once you book, your appointment, date and status will appear here."
              : "Try another filter to see your other consultation requests."}</p>
            {filter === "all" && (
              <div className="booking-next-steps" aria-label="How consultation booking works">
                <div><span>01</span><strong>Send a request</strong><small>Choose an astrologer and a suitable time.</small></div>
                <div><span>02</span><strong>Wait for confirmation</strong><small>Your booking status will update here.</small></div>
                <div><span>03</span><strong>Attend your consultation</strong><small>Use the confirmed date and time.</small></div>
              </div>
            )}
            {filter !== "all" && <button className="booking-reset-filter" type="button" onClick={() => setFilter("all")}>View all bookings</button>}
          </div>
        ) : !error ? (
          <div className="booking-card-list">
            {visibleRows.map((booking) => (
              <article className="booking-card" key={booking._id}>
                <div className="booking-card-main">
                  <div className="booking-astrologer-avatar" aria-hidden="true">{initials(booking.astrologerName)}</div>
                  <div className="booking-card-person">
                    <span className="booking-card-kicker">ASTROLOGER</span>
                    <h3>{booking.astrologerName || "Astrologer details pending"}</h3>
                    <p>{booking.type === "video" ? "Online video consultation" : "Text consultation"}</p>
                  </div>
                  <span className={`booking-status status-${booking.status}`}>
                    <i aria-hidden="true" /> {statusText[booking.status] || booking.status}
                  </span>
                </div>

                <div className="booking-card-details">
                  <div><span className="booking-detail-icon" aria-hidden="true">▦</span><div><small>DATE</small><strong>{formatDate(booking.date)}</strong></div></div>
                  <div><span className="booking-detail-icon" aria-hidden="true">◷</span><div><small>TIME</small><strong>{booking.slot}</strong></div></div>
                  <div><span className="booking-detail-icon" aria-hidden="true">⌁</span><div><small>BOOKING ID</small><strong>JS-{booking._id.slice(-8).toUpperCase()}</strong></div></div>
                </div>

                <div className={`booking-card-message message-${booking.status}`}>
                  <span aria-hidden="true">{booking.status === "confirmed" ? "✓" : booking.status === "completed" ? "✦" : booking.status === "rejected" || booking.status === "cancelled" ? "!" : "i"}</span>
                  <p>{statusDescription(booking.status)}</p>
                </div>

                {["rejected", "cancelled"].includes(booking.status) && (
                  <div className="booking-card-actions">
                    <Link to="/consultation">Find another astrologer <span aria-hidden="true">→</span></Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : null}
      </div>
      <div className="booking-help-note"><span aria-hidden="true">✧</span><p>Need help with a booking? <Link to="/contact">Contact our team</Link> and include your booking ID.</p></div>
    </main>
  );
}
