import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../store/AuthContext.tsx";
import { useCart } from "../../store/CartContext.tsx";
import { usePremium } from "../../store/PremiumContext.tsx";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import type { Currency } from "../../utils/format.ts";
import Logo from "./Logo.tsx";

type Popup = "bell" | "account" | null;

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLang, currency, setCurrency, t } = usePrefs();
  const { count } = useCart();
  const { isPremium } = usePremium();
  const { openModal, requireAuth, setRegisterMode, clearPending } = useUI();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [popup, setPopup] = useState<Popup>(null);

  // Close the menus on a new page, on Escape, and when clicking outside
  useEffect(() => {
    setPopup(null);
  }, [pathname]);
  useEffect(() => {
    const onClick = (e: MouseEvent) => !(e.target as HTMLElement).closest(".popup-wrap") && setPopup(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPopup(null);
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const home = user ? "/dashboard" : "/";
  const toggle = (p: Exclude<Popup, null>) => setPopup((cur) => (cur === p ? null : p));
  const soon = () => {
    setPopup(null);
    openModal("soon");
  };
  const go = (to: string) => {
    setPopup(null);
    navigate(to);
  };
  const name = user?.name || (lang === "en" ? "Guest" : "पाहुना");
  const initial = (user?.name || "G").charAt(0).toUpperCase();

  return (
    <nav>
      <Link className="nav-logo" to={home}>
        <Logo />
        <span>{t("Jyotish Sansar", "ज्योतिष संसार")}</span>
      </Link>

      {user && (
        <div className="nav-links">
          <Link to={home} className={pathname === "/" || pathname === "/dashboard" ? "is-active" : ""}>{t("Home", "गृहपृष्ठ")}</Link>
          <Link to="/consultation" className={pathname.startsWith("/consultation") ? "is-active" : ""}>{t("Consultation", "परामर्श")}</Link>
          <Link to="/books" className={pathname.startsWith("/books") ? "is-active" : ""}>{t("Books", "पुस्तकहरू")}</Link>
          <Link to="/patro" className={pathname === "/patro" ? "is-active" : ""}>{t("Patro", "पात्रो")}</Link>
          <Link to="/premium" className={pathname === "/premium" ? "is-active" : ""}>{t("Premium", "प्रिमियम")}</Link>
        </div>
      )}

      <div className="nav-right">
        {!user && (
          <>
            <div className="language-toggle">
              <button className={lang === "en" ? "is-active" : ""} onClick={() => setLang("en")}>EN</button>
              <button className={lang === "ne" ? "is-active" : ""} onClick={() => setLang("ne")}>नेपाली</button>
            </div>
            <button
              className="btn btn-primary"
              onClick={() => { clearPending(); setRegisterMode(false); openModal("login"); }}
            >
              {t("Login", "लगइन")}
            </button>
          </>
        )}

        {user && (
          <div className="nav-account">
            <div className="popup-wrap">
              <button className="icon-button" aria-label="Notifications" onClick={() => toggle("bell")}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg>
              </button>
              <div className={"popup" + (popup === "bell" ? " is-active" : "")}>
                <div className="popup-empty">{t("No new notifications", "कुनै नयाँ सूचना छैन")}</div>
              </div>
            </div>

            <Link className="icon-button" to="/cart" aria-label="Cart">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 7H6" /></svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>

            <div className="popup-wrap">
              <button className="account-button" aria-label="Account" onClick={() => toggle("account")}>
                <span className="account-avatar">{user.profilePhoto ? <img src={user.profilePhoto} alt="" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}}/> : initial}</span>
                <span>{name}</span>
                <span>▾</span>
              </button>
              <div className={"popup popup-wide" + (popup === "account" ? " is-active" : "")}>
                <b>{name}</b>
                {isPremium && <span className="premium-badge">{t("Premium", "प्रिमियम")}</span>}
                <div className="popup-email">{user.email}</div>
                <button className="btn premium-button" onClick={() => go("/premium")}>
                  {isPremium ? t("Premium member ✓", "प्रिमियम सदस्य ✓") : t("Go Premium →", "प्रिमियम लिनुहोस् →")}
                </button>
                <div className="account-tiles">
                  <button className="account-tile" onClick={() => go("/account/kundalis")}><i>📜</i><span>{t("Kundalis", "कुण्डलीहरू")}</span></button>
                  <button className="account-tile" onClick={soon}><i>💬</i><span>{t("Consults", "परामर्शहरू")}</span></button>
                  <button className="account-tile" onClick={soon}><i>🪔</i><span>{t("Poojas", "पूजाहरू")}</span></button>
                </div>
                <div className="divider" />
                <button className="account-row" onClick={() => go("/account/profile")}><i>👤</i><span>{t("Edit profile", "प्रोफाइल सम्पादन")}</span></button>
                <button className="account-row" onClick={() => go("/account/questions")}><i>💬</i><span>{t("My questions", "मेरा प्रश्नहरू")}</span></button>
                <div className="account-label">{t("Language", "भाषा")}</div>
                <div className="segmented">
                  <button className={lang === "ne" ? "is-active" : ""} onClick={() => setLang("ne")}>नेपाली</button>
                  <button className={lang === "en" ? "is-active" : ""} onClick={() => setLang("en")}>English</button>
                </div>
                <div className="account-label">{t("Currency", "मुद्रा")}</div>
                <div className="segmented">
                  {(["NPR", "USD", "INR"] as Currency[]).map((c) => (
                    <button key={c} className={currency === c ? "is-active" : ""} onClick={() => setCurrency(c)}>{c}</button>
                  ))}
                </div>
                <div className="divider" />
                <button className="account-row" onClick={soon}><i>⚙️</i><span>{t("Settings", "सेटिङ")}</span></button>
                <button className="account-row" onClick={soon}><i>🔑</i><span>{t("Change Password", "पासवर्ड परिवर्तन")}</span></button>
                <div className="divider" />
                <button className="account-row" onClick={() => { logout(); setPopup(null); navigate("/"); }}><i>↩️</i><span>{t("Logout", "लगआउट")}</span></button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
