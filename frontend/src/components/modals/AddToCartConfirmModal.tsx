import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import type { Book } from "../../types/api.ts";
import { rs } from "../../utils/format.ts";
import Modal from "../common/Modal.tsx";

/** Small "Do you want to buy this book?" pop-up. payload = { book, onConfirm } */
export default function AddToCartConfirmModal() {
  const { t, lang } = usePrefs();
  const { payload, closeModal } = useUI();
  const { book, onConfirm } = payload as { book: Book; onConfirm: () => void };

  function ok() {
    onConfirm();
    closeModal();
  }

  return (
    <Modal>
      <h3>{t("Add to cart", "कार्टमा राख्नुहोस्")}</h3>
      <p className="confirm-text">
        {t("Do you want to buy", "के तपाईं किन्न चाहनुहुन्छ")} <b>“{book.title[lang]}”</b>{lang === "en" ? "?" : " ?"}
      </p>
      <div className="confirm-price">{t(rs(book.price, "en"), rs(book.price, "ne"))}</div>
      <div className="confirm-actions">
        <button className="btn" onClick={closeModal}>{t("Cancel", "रद्द गर्नुहोस्")}</button>
        <button className="btn btn-primary" onClick={ok}>{t("OK", "ठीक छ")}</button>
      </div>
    </Modal>
  );
}
