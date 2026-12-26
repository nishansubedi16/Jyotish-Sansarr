import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import AskForm from "../components/consultation/AskForm.tsx";
import {astrologerApi} from "../api/services.ts";
import type {PublicAstrologer} from "../api/types.ts";
import {usePrefs} from "../store/PrefsContext.tsx";
import {useUI} from "../store/UIContext.tsx";
export default function Consultation(){
 const {t}=usePrefs();const {openModal,requireAuth}=useUI();
 const [rows,setRows]=useState<PublicAstrologer[]>([]);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
 useEffect(()=>{astrologerApi.approved().then(setRows).catch(e=>setError(e instanceof Error?e.message:"Unable to load astrologers")).finally(()=>setLoading(false));},[]);
 return <section id="consultation-page">
  <div className="consultation-heading"><span className="eyebrow">{t("PERSONALISED GUIDANCE","व्यक्तिगत मार्गदर्शन")}</span><h2>{t("Find your astrologer","आफ्नो ज्योतिषी छान्नुहोस्")}</h2><p className="section-subtitle">{t("Explore verified astrologers, learn about their experience and book a consultation that suits you.","प्रमाणित ज्योतिषीको अनुभव बुझ्नुहोस् र आफ्नो समयअनुसार परामर्श बुक गर्नुहोस्।")}</p></div>
  {error&&<p role="alert" className="consultation-alert">{error}</p>}
  {loading&&<p className="consultation-empty">{t("Loading astrologers…","ज्योतिषीहरू लोड हुँदैछन्…")}</p>}
  <div className="consultation-grid">{rows.map(a=><article className="astrologer-card" key={a.id}>
   <div className="astrologer-photo">{a.profilePhoto?<img src={a.profilePhoto} alt={a.name}/>:<span>✦</span>}</div>
   <div className="astrologer-details"><h3>{a.name}</h3>
    <div className="card-meta">{a.yearsExperience??0} {t("years of experience","वर्षको अनुभव")}</div>
    <p className="astrologer-intro">{a.biography||t("An approved Jyotish Sansar astrologer ready to guide you with a personalised consultation.","व्यक्तिगत परामर्शमार्फत मार्गदर्शन गर्न तयार ज्योतिषी।")}</p>
    <div className="chip-list">{(a.expertise||"").split(",").filter(Boolean).slice(0,3).map(x=><span className="chip" key={x}>{x.trim()}</span>)}</div>
    <p className="astrologer-language">{a.languages?`${t("Languages:","भाषाहरू:")} ${a.languages}`:""}</p>
    <p className="astrologer-fee">{a.consultationFee!=null?`${t("Consultation fee","परामर्श शुल्क")} · NPR ${a.consultationFee}`:t("Fee shared after booking","बुकिङपछि शुल्क जानकारी")}</p>
    <div className="astrologer-card-actions"><Link className="btn astrologer-view" to={`/consultation/${a.id}`}>{t("View profile","प्रोफाइल हेर्नुहोस्")}</Link><button type="button" className="btn astrologer-book" onClick={()=>requireAuth(()=>openModal("appointment",{astrologerId:a.id}))}>{t("Book Now","बुक गर्नुहोस्")}</button></div>
   </div></article>)}</div>
  {!loading&&!rows.length&&!error&&<div className="consultation-empty"><h3>{t("No astrologers available yet","अहिले ज्योतिषी उपलब्ध छैनन्")}</h3><p>{t("Approved astrologer profiles will appear here as soon as they are available.","स्वीकृत ज्योतिषीका प्रोफाइल यहाँ देखिनेछन्।")}</p></div>}
  <div className="consultation-ask-box"><h3>{t("Have a question?","केही सोध्न चाहनुहुन्छ?")}</h3><p>{t("Send your question to our astrology team.","हाम्रो ज्योतिष टोलीलाई आफ्नो प्रश्न पठाउनुहोस्।")}</p><AskForm/></div>
 </section>;
}
