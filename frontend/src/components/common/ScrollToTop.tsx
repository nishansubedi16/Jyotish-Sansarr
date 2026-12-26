import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Every new page starts at the top. A link like /dashboard#rashifal-section scrolls to that section instead. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
