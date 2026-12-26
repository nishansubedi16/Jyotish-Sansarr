import { useEffect, useState } from "react";
import { appointmentApi, astrologerApi } from "../../services/services.ts";
import { usePrefs } from "../../store/PrefsContext.tsx";
import { toDateParts, useDateValue } from "../../hooks/useDateValue.ts";
import { toAD } from "../../utils/nepaliCalendar.ts";
import DatePicker from "../common/DatePicker.tsx";
import Modal from "../common/Modal.tsx";
import { useUI } from "../../store/UIContext.tsx";

const SLOTS = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];

export default function AppointmentModal() {
  const { t, lang, n } = usePrefs();
  const { payload } = useUI();
  const [astrologerId,setAstrologerId] = useState(Number((payload as {astrologerId?:number}|null)?.astrologerId)||0);
  const [astrologers,setAstrologers] = useState<{id:number;name:string}[]>([]);
  useEffect(()=>{astrologerApi.approved().then(setAstrologers).catch(()=>undefined);},[]);
  const en = lang === "en";
  const [date, setDate] = useDateValue();
  const [taken, setTaken] = useState<string[]>([]);
  const [slot, setSlot] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const ad = toAD(toDateParts(date), lang);

  const loadSlots = () => {
    if (!ad) return setTaken([]);
    appointmentApi.takenSlots(ad, astrologerId).then(setTaken).catch(() => undefined);
  };
  useEffect(() => {
    setSlot("");
    loadSlots();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ad, astrologerId]);

  const free = SLOTS.filter((s) => !taken.includes(s));

  async function book() {
    setError("");
    setDone(false);
    if (!ad || !slot) return setError(en ? "Please choose a date and a time." : "कृपया मिति र समय छान्नुहोस्।");
    try {
      if (!astrologerId) return setError(en ? "Please select an astrologer first." : "पहिले ज्योतिषी छान्नुहोस्।");
      await appointmentApi.book(ad, slot, astrologerId);
      setDone(true);
    } catch (x) {
      setError((x as Error).message);
    }
    loadSlots();
  }

  return (
    <Modal>
      <h3>{t("Take appointment", "अपोइन्टमेन्ट लिनुहोस्")}</h3>
      <label>{t("Astrologer","ज्योतिषी")}</label>
      <select value={astrologerId} onChange={e=>{setAstrologerId(Number(e.target.value));setSlot("");}}><option value={0}>{t("Choose an astrologer","ज्योतिषी छान्नुहोस्")}</option>{astrologers.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select>
      <label>{t("Date", "मिति")}</label>
      <DatePicker value={date} onChange={setDate} future />
      <label>{t("Time", "समय")}</label>
      <select value={slot} onChange={(e) => setSlot(e.target.value)}>
        {!ad ? (
          <option value="">{en ? "Choose a date first" : "पहिले मिति छान्नुहोस्"}</option>
        ) : (
          <>
            <option value="">{en ? "Choose a time" : "समय छान्नुहोस्"}</option>
            {free.map((s) => <option key={s} value={s}>{n(s)}</option>)}
            {!free.length && <option value="" disabled>{en ? "No free slots on this date" : "यो मितिमा खाली समय छैन"}</option>}
          </>
        )}
      </select>
      <div className="form-actions">
        <span />
        <button className="btn btn-primary" onClick={book}>{t("Book appointment", "अपोइन्टमेन्ट बुक गर्नुहोस्")}</button>
      </div>
      <div className="form-note form-error" style={{ color: "#b3261e", fontWeight: 500 }}>{error}</div>
      {done && <div className="success-message is-active">{t("Appointment requested. You will get a PIN by email.", "अपोइन्टमेन्ट अनुरोध गरियो। तपाईंले इमेलमा PIN पाउनुहुनेछ।")}</div>}
    </Modal>
  );
}
