import { useEffect } from "react";

/** The "Added to your cart" message in the middle of the screen.
 *  It closes by itself after 5 seconds, or as soon as the person moves the mouse,
 *  clicks, touches the screen, scrolls or presses a key. */
export default function CartToast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    // Wait a moment first, so the mouse click that just added the book does not close it at once
    const arm = setTimeout(() => {
      EVENTS.forEach((e) => window.addEventListener(e, onClose, { passive: true }));
    }, 600);
    return () => {
      clearTimeout(timer);
      clearTimeout(arm);
      EVENTS.forEach((e) => window.removeEventListener(e, onClose));
    };
  }, [onClose]);

  return (
    <div className="cart-toast" role="status">
      <span className="cart-toast-icon">✓</span>
      {message}
    </div>
  );
}

const EVENTS = ["mousemove", "mousedown", "touchstart", "keydown", "wheel", "scroll"];
