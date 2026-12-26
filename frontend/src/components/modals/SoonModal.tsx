import { usePrefs } from "../../store/PrefsContext.tsx";
import Modal from "../common/Modal.tsx";

export default function SoonModal() {
  const { t } = usePrefs();
  return (
    <Modal>
      <h3>{t("Coming soon", "छिट्टै आउँदैछ")}</h3>
      <p style={{ color: "var(--muted)" }}>{t("This service is coming soon.", "यो सेवा छिट्टै आउँदैछ।")}</p>
    </Modal>
  );
}
