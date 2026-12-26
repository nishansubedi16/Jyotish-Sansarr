import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { useUI } from "../../store/UIContext.tsx";
import { describeToday } from "../../utils/today.ts";
import ZodiacDial from "./ZodiacDial.tsx";

const SLIDES = 3;
const arrow = (d: string) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

/** Top banner: 3 sliding messages on the left, zodiac dial on the right */
export default function Hero() {
  const { t, lang } = usePrefs();
  const { requireAuth, openModal } = useUI();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipeStart = useRef<number | null>(null);
  const go = (n: number) => setIndex((n + SLIDES) % SLIDES);

  // Auto-advance every 6 seconds (not for people who prefer less motion, and not while hovering)
  useEffect(() => {
    if (paused || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES), 6000);
    return () => clearInterval(id);
  }, [paused, index]);

  // Slides that are off-screen cannot be tabbed into or read out. (inert is set on the element itself.)
  const slideProps = (i: number) => ({
    className: "slide",
    "aria-hidden": i !== index,
    ref: (el: HTMLDivElement | null) => {
      if (el) el.inert = i !== index;
    },
  });

  return (
    <header className="hero">
      <div className="hero-stars" />
      <button className="slider-arrow arrow-left" aria-label="Previous slide" onClick={() => go(index - 1)}>{arrow("M15 5l-7 7 7 7")}</button>
      <button className="slider-arrow arrow-right" aria-label="Next slide" onClick={() => go(index + 1)}>{arrow("M9 5l7 7-7 7")}</button>

      <div className="hero-inner">
        <div className="hero-layout">
          <div className="hero-content">
            <div
              className="slider"
              role="region"
              aria-roledescription="carousel"
              aria-label="Highlights"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              onPointerDown={(e) => { swipeStart.current = e.clientX; setPaused(true); }}
              onPointerUp={(e) => {
                if (swipeStart.current !== null) {
                  const dx = e.clientX - swipeStart.current;
                  if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
                  swipeStart.current = null;
                }
                setPaused(false);
              }}
              onPointerCancel={() => { swipeStart.current = null; setPaused(false); }}
            >
              <div className="slider-track" style={{ transform: `translateX(-${index * 100}%)` }}>
                <div {...slideProps(0)}>
                  <h1>{t("Know your stars, know your path", "आफ्ना ग्रह चिन्नुहोस्, बाटो पहिल्याउनुहोस्")}</h1>
                  <p className="hero-today">{describeToday(lang).heroLine}</p>
                  <p className="hero-lead">{t("Talk to an astrologer or get your kundali. Simple and clear.", "ज्योतिषसँग कुरा गर्नुहोस् वा आफ्नो कुण्डली बनाउनुहोस्। सरल र स्पष्ट।")}</p>
                </div>
                <div {...slideProps(1)}>
                  <h2 className="slide-heading">{t("Talk with an astrologer", "ज्योतिषसँग कुरा गर्नुहोस्")}</h2>
                  <p className="hero-lead">{t("Write your question or book a video call with our astrologers.", "आफ्नो प्रश्न लेख्नुहोस् वा भिडियो कलमा ज्योतिषसँग कुरा गर्न समय लिनुहोस्।")}</p>
                  <div className="hero-buttons">
                    <button className="btn btn-primary" onClick={() => requireAuth(() => openModal("ask"))}>{t("Ask the astrologer", "ज्योतिषलाई सोध्नुहोस्")}</button>
                    <button className="btn" onClick={() => requireAuth(() => openModal("appointment"))}>{t("Take appointment", "अपोइन्टमेन्ट लिनुहोस्")}</button>
                  </div>
                </div>
                <div {...slideProps(2)}>
                  <h2 className="slide-heading">{t("Get your kundali", "आफ्नो कुण्डली बनाउनुहोस्")}</h2>
                  <p className="hero-lead">{t("A free short summary. Full details for Rs 200, and a printed kundali for Rs 250.", "निःशुल्क छोटो सारांश। पूर्ण विवरण रु २००, र प्रिन्ट गरिएको कुण्डली रु २५०।")}</p>
                  <div className="hero-buttons">
                    <button className="btn btn-primary" onClick={() => requireAuth(() => navigate("/kundali"))}>{t("Generate kundali", "कुण्डली बनाउनुहोस्")}</button>
                    <button className="btn" onClick={() => requireAuth(() => openModal("print"))}>{t("Print your kundali · Rs 250", "कुण्डली प्रिन्ट गर्नुहोस् · रु २५०")}</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="slider-dots">
              {Array.from({ length: SLIDES }, (_, i) => (
                <button key={i} className={i === index ? "is-active" : ""} aria-label={"Slide " + (i + 1)} aria-current={i === index} onClick={() => go(i)} />
              ))}
            </div>
          </div>
          <ZodiacDial />
        </div>
      </div>
    </header>
  );
}
