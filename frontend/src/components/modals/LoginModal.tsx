import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/AuthContext.tsx";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import Modal from "../common/Modal.tsx";

export default function LoginModal() {
  const { t, lang } = usePrefs();
  const { login, register } = useAuth();
  const { registerMode, setRegisterMode, closeModal, runPending } = useUI();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const en = lang === "en";

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) return setError(en ? "Please enter your email and password." : "कृपया इमेल र पासवर्ड लेख्नुहोस्।");
    if (registerMode && !name.trim()) return setError(en ? "Please enter your name." : "कृपया आफ्नो नाम लेख्नुहोस्।");
    setBusy(true);
    try {
      if (registerMode) await register(name.trim(), email.trim(), password);
      else await login(email.trim(), password);
      closeModal();
      // If the person was stopped by the login gate, continue what they wanted. Otherwise go to the dashboard.
      if (!runPending()) navigate("/dashboard");
    } catch (x) {
      const msg = (x as Error).message;
      setError(msg === "Failed to fetch" ? (en ? "Cannot reach the server." : "सर्भरसँग जोडिन सकिएन।") : msg);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal>
      <form onSubmit={submit}>
        <h3>{registerMode ? t("Create your account", "आफ्नो खाता बनाउनुहोस्") : t("Login to continue", "जारी राख्न लगइन गर्नुहोस्")}</h3>
        {registerMode && (
          <div>
            <label>{t("Full name", "पूरा नाम")}</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
        )}
        <label>{t("Email", "इमेल")}</label>
        <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>{t("Password", "पासवर्ड")}</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div className="form-actions">
          <button type="button" className="link-button" onClick={() => setRegisterMode(!registerMode)}>
            {registerMode ? t("Have an account? Login", "खाता छ? लगइन गर्नुहोस्") : t("No account? Sign up", "खाता छैन? साइन अप गर्नुहोस्")}
          </button>
          <button type="submit" className="btn btn-primary" disabled={busy}>
            {registerMode ? t("Sign up", "साइन अप") : t("Login", "लगइन")}
          </button>
        </div>
        <div className="form-note form-error" style={{ color: "#b3261e", fontWeight: 500 }}>{error}</div>
      </form>
    </Modal>
  );
}
