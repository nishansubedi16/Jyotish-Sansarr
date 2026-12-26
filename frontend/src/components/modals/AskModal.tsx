import { usePrefs } from "../../store/PrefsContext.tsx";
import AskForm from "../consultation/AskForm.tsx";
import Modal from "../common/Modal.tsx";

export default function AskModal() {
  const { t } = usePrefs();
  return (
    <Modal>
      <h3>{t("Ask the astrologer", "ज्योतिषलाई सोध्नुहोस्")}</h3>
      <AskForm />
    </Modal>
  );
}
