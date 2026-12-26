import { useEffect, type ReactNode } from "react";
import { useUI } from "../../store/UIContext.tsx";

/** The dark overlay and white box. Put one pop-up screen inside as children. */
export default function Modal({ children }: { children: ReactNode }) {
  const { clearPending, closeModal } = useUI();
  const dismiss = () => {
    clearPending();
    closeModal();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="modal-overlay is-active" onMouseDown={(e) => e.target === e.currentTarget && dismiss()}>
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={dismiss} aria-label="Close">×</button>
        <div className="modal-content is-active">{children}</div>
      </div>
    </div>
  );
}
