import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { kundaliApi } from "../services/services.ts";
import type { KundaliInput, KundaliResult as Result, SavedKundali } from "../types/api.ts";
import DatePicker from "../components/common/DatePicker.tsx";
import PlaceInput from "../components/common/PlaceInput.tsx";
import KundaliResult from "../components/kundali/KundaliResult.tsx";
import MiniCalendar from "../components/kundali/MiniCalendar.tsx";
import { usePrefs } from "../store/PrefsContext.tsx";
import { usePremium } from "../store/PremiumContext.tsx";
import { useUI } from "../store/UIContext.tsx";
import { toDateParts, useDateValue } from "../hooks/useDateValue.ts";
import { AD_MONTHS_EN } from "../data/calendarNames.ts";
import { BS_MONTHS_NE } from "../data/months.ts";
import { toAD } from "../utils/nepaliCalendar.ts";

const GENDERS: KundaliInput["gender"][] = ["female", "male", "other"];
const SHORT_EN = AD_MONTHS_EN.map((m) => m.slice(0, 3));

/** Birth details + result, in 3 short steps. Opening a saved kundali shows its result directly. */
export default function Kundali() {
  const { t, lang, n } = usePrefs();
  const { isPremium } = usePremium();
  const { requireAuth, openModal } = useUI();
  const opened = (useLocation().state as { saved?: SavedKundali } | null)?.saved;
  const en = lang === "en";

  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [gender, setGender] = useState<KundaliInput["gender"] | "">("");
  const [genderText, setGenderText] = useState("");
  const [dob, setDob] = useDateValue();
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [error, setError] = useState("");
  const [input, setInput] = useState<KundaliInput | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [info, setInfo] = useState("");
  const [saved, setSaved] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  // Show a kundali that was opened from the saved list
  useEffect(() => {
    if (!opened) return;
    setName(opened.name);
    setResult(opened.result);
    setInfo([opened.dob, opened.tob, opened.place].join(" · "));
    setSaved(true);
  }, [opened]);

  const dobText = () => {
    const p = toDateParts(dob);
    if (!p) return "";
    return n(p.d) + " " + (en ? SHORT_EN : BS_MONTHS_NE)[p.m] + " " + n(p.y);
  };
  const birthInfo = () => [dobText(), time, place.trim()].filter(Boolean).join(" · ") || (en ? "Birth details not entered" : "जन्म विवरण राखिएको छैन");

  async function generate() {
    setError("");
    const date = toAD(toDateParts(dob), lang);
    if (!name.trim() || !gender || !date || !time || !place.trim()) {
      return setError(en ? "Please fill in your name, a valid date, time and place of birth." : "कृपया नाम, मान्य जन्म मिति, समय र स्थान भर्नुहोस्।");
    }
    const body: KundaliInput = { name: name.trim(), gender, dob: date, tob: time, place: place.trim() };
    try {
      const d = await kundaliApi.generate(body);
      setInput(body);
      setResult(d.result);
      setInfo(birthInfo());
      setSaved(false);
      setSavedMsg("");
      setUnlocked(isPremium);
    } catch (x) {
      setError((x as Error).message);
    }
  }

  async function save() {
    if (!input || saved) return;
    setSaved(true);
    try {
      await kundaliApi.generate(input, true);
      setSavedMsg(en ? "Saved. You can see it in See your kundali." : "सुरक्षित भयो। 'तपाईंको कुण्डली हेर्नुहोस्' मा हेर्न सकिन्छ।");
    } catch (x) {
      setSaved(false);
      setSavedMsg((x as Error).message);
    }
  }

  const next = () => (step < 2 ? setStep(step + 1) : requireAuth(generate));
  const showUnlocked = unlocked || isPremium;

  return (
    <section id="kundali-page">
      <div className="kundali-layout">
        <div>
          <h2>{t("Generate your kundali", "आफ्नो कुण्डली बनाउनुहोस्")}</h2>
          <p className="section-subtitle">{t("Three short steps. Takes under a minute.", "तीन छोटा चरण। एक मिनेटभन्दा कम लाग्छ।")}</p>
          <div className="kundali-form">
            <div className="step-progress">{[0, 1, 2].map((i) => <i key={i} className={i <= step ? "is-active" : ""} />)}</div>

            <div className={"form-step" + (step === 0 ? " is-active" : "")}>
              <label>{t("Full name", "पूरा नाम")}</label>
              <input value={name} onChange={(e) => setName(e.target.value)} />
              <label>{t("Gender", "लिङ्ग")}</label>
              <input
                type="text"
                list="kundali-gender-options"
                value={genderText}
                autoComplete="off"
                onChange={(e) => {
                  const value = e.target.value;
                  setGenderText(value);
                  const match = GENDERS.find((g) => g === value.trim().toLowerCase());
                  setGender(match || "");
                }}
                aria-label={t("Gender", "लिङ्ग")}
              />
              <datalist id="kundali-gender-options">
                <option value="Female">{t("Female", "महिला")}</option>
                <option value="Male">{t("Male", "पुरुष")}</option>
                <option value="Other">{t("Other", "अन्य")}</option>
              </datalist>
            </div>

            <div className={"form-step" + (step === 1 ? " is-active" : "")}>
              <label>{t("Date of birth", "जन्म मिति")}</label>
              <DatePicker value={dob} onChange={setDob} />
              <label>{t("Time of birth", "जन्म समय")}</label>
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>

            <div className={"form-step" + (step === 2 ? " is-active" : "")}>
              <label>{t("Place of birth", "जन्म स्थान")}</label>
              <PlaceInput value={place} onChange={setPlace} />
            </div>

            <div className="form-note form-error" style={{ color: "#b3261e", fontWeight: 500 }}>{error}</div>
            <div className="form-actions">
              <button className="btn" style={{ visibility: step === 0 ? "hidden" : "visible" }} onClick={() => setStep(step - 1)}>{t("Back", "पछाडि")}</button>
              <button className="btn btn-primary" onClick={next}>{step === 2 ? t("Generate kundali", "कुण्डली बनाउनुहोस्") : t("Next", "अर्को")}</button>
            </div>
          </div>

          {result && (
            <KundaliResult
              name={name}
              info={info}
              result={result}
              unlocked={showUnlocked}
              isPremium={isPremium}
              saved={saved}
              savedMessage={savedMsg}
              onSave={() => requireAuth(save)}
              onPrint={() => requireAuth(() => openModal("print"))}
              onUnlock={() => requireAuth(() => setUnlocked(true))}
            />
          )}
        </div>
        <MiniCalendar />
      </div>
    </section>
  );
}
