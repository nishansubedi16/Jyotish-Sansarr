import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { useAuth } from "./AuthContext.tsx";

export type ModalName =
  | "login" | "ask" | "appointment" | "print" | "donate" | "more" | "sign" | "premium" | "soon" | "addToCart";

interface UI {
  modal: ModalName | null;
  /** Extra data for the open pop-up (for example which zodiac sign or which plan) */
  payload: unknown;
  /** Login or sign-up mode of the login pop-up */
  registerMode: boolean;
  setRegisterMode: (v: boolean) => void;
  openModal: (name: ModalName, payload?: unknown) => void;
  closeModal: () => void;
  /** Runs the action now if logged in, otherwise asks the person to log in first */
  requireAuth: (action: () => void) => void;
  /** Called by the login pop-up after a successful login. Returns true if an action was waiting. */
  runPending: () => boolean;
  clearPending: () => void;
}

const UIContext = createContext<UI | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [modal, setModal] = useState<ModalName | null>(null);
  const [payload, setPayload] = useState<unknown>(null);
  const [registerMode, setRegisterMode] = useState(false);
  const pending = useRef<(() => void) | null>(null);

  const openModal = useCallback((name: ModalName, p?: unknown) => {
    setPayload(p ?? null);
    setModal(name);
  }, []);
  const closeModal = useCallback(() => setModal(null), []);

  const requireAuth = useCallback(
    (action: () => void) => {
      if (user) return action();
      pending.current = action;
      setRegisterMode(false);
      openModal("login");
    },
    [user, openModal],
  );

  const runPending = useCallback(() => {
    const fn = pending.current;
    pending.current = null;
    if (fn) fn();
    return !!fn;
  }, []);
  const clearPending = useCallback(() => {
    pending.current = null;
  }, []);

  const value = useMemo(
    () => ({ modal, payload, registerMode, setRegisterMode, openModal, closeModal, requireAuth, runPending, clearPending }),
    [modal, payload, registerMode, openModal, closeModal, requireAuth, runPending, clearPending],
  );
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UI {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside UIProvider");
  return ctx;
}
