import type { ReactNode } from "react";
import ModalHost from "../modals/ModalHost.tsx";
import ScrollToTop from "../common/ScrollToTop.tsx";
import Footer from "./Footer.tsx";
import Navbar from "./Navbar.tsx";

/** Navbar on top, the page in the middle, footer at the bottom, pop-ups above everything */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      {children}
      <Footer />
      <ModalHost />
    </>
  );
}
