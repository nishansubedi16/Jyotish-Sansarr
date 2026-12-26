import { useUI } from "../../store/UIContext.tsx";
import AppointmentModal from "./AppointmentModal.tsx";
import AddToCartConfirmModal from "./AddToCartConfirmModal.tsx";
import AskModal from "./AskModal.tsx";
import DonateModal from "./DonateModal.tsx";
import LoginModal from "./LoginModal.tsx";
import MoreModal from "./MoreModal.tsx";
import PremiumConfirmModal from "./PremiumConfirmModal.tsx";
import PrintModal from "./PrintModal.tsx";
import SignModal from "./SignModal.tsx";
import SoonModal from "./SoonModal.tsx";

/** Shows the pop-up that is currently open (only one at a time) */
export default function ModalHost() {
  const { modal } = useUI();
  switch (modal) {
    case "login": return <LoginModal />;
    case "ask": return <AskModal />;
    case "appointment": return <AppointmentModal />;
    case "print": return <PrintModal />;
    case "donate": return <DonateModal />;
    case "more": return <MoreModal />;
    case "sign": return <SignModal />;
    case "premium": return <PremiumConfirmModal />;
    case "addToCart": return <AddToCartConfirmModal />;
    case "soon": return <SoonModal />;
    default: return null;
  }
}
