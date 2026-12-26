import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import Modal from "../common/Modal.tsx";

/** Shown to visitors who are not logged in and want to see more */
export default function MoreModal() {
  const { t } = usePrefs();
  const { openModal, setRegisterMode } = useUI();
  const go = (register: boolean) => {
    setRegisterMode(register);
    openModal("login");
  };
  return (
    <Modal>
      <h3>{t("Log in to see more", "थप हेर्न लगइन गर्नुहोस्")}</h3>
      <p style={{ color: "var(--muted)" }}>
        {t("Create a free account or log in to see all astrologers and books.", "सबै ज्योतिष र पुस्तक हेर्न निःशुल्क खाता बनाउनुहोस् वा लगइन गर्नुहोस्।")}
      </p>
      <div className="hero-buttons">
        <button className="btn btn-primary" onClick={() => go(false)}>{t("Login", "लगइन")}</button>
        <button className="btn" onClick={() => go(true)}>{t("Sign up", "साइन अप")}</button>
      </div>
    </Modal>
  );
}
