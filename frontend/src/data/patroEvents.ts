// Festivals and holidays shown in the Patro.
export interface PatroEvent { en: string; ne: string; h: boolean }
const EV: Record<string, PatroEvent[]> = {};
function ev(m: number, d: number, en: string, ne: string, h: number) {
  (EV[m + "-" + d] = EV[m + "-" + d] || []).push({ en, ne, h: !!h });
}
ev(0,1,"New Year","नयाँ वर्ष",1);ev(0,18,"Buddha Jayanti","बुद्ध जयन्ती",1);ev(1,15,"Republic Day","गणतन्त्र दिवस",1);ev(4,12,"Rakshya Bandhan","रक्षा बन्धन",1);ev(4,13,"Gai Jatra","गाईजात्रा",0);ev(4,19,"Krishna Janmashtami","कृष्ण जन्माष्टमी",1);ev(4,29,"Haritalika Teej","हरितालिका तीज",0);
ev(5,3,"Constitution Day","संविधान दिवस",1);ev(5,9,"Indra Jatra","इन्द्रजात्रा",0);ev(5,18,"Jitiya","जितिया",0);ev(5,25,"Ghatasthapana","घटस्थापना",1);ev(5,31,"Dashain holiday","दशैं बिदा",1);
for (let q = 1; q <= 6; q++)ev(6,q,"Dashain holiday","दशैं बिदा",1);for (let q = 22; q <= 26; q++)ev(6,q,"Tihar holiday","तिहार बिदा",1);
ev(6,29,"Chhath","छठ",1);ev(8,9,"Udhauli / Yomari Punhi","उधौली / योमरी पुन्ही",1);ev(8,10,"Christmas","क्रिसमस",1);ev(8,15,"Tamu Lhosar","तमु ल्होसार",1);ev(8,27,"Prithvi Jayanti","पृथ्वी जयन्ती",1);
ev(9,1,"Maghe Sankranti","माघे संक्रान्ति",1);ev(9,16,"Martyrs' Day","सहिद दिवस",1);ev(9,24,"Sonam Lhosar","सोनाम ल्होसार",1);ev(9,28,"Basanta Panchami","बसन्त पञ्चमी",0);
ev(10,7,"Democracy Day","प्रजातन्त्र दिवस",1);ev(10,22,"Maha Shivaratri","महाशिवरात्रि",1);ev(10,24,"International Women's Day","अन्तर्राष्ट्रिय महिला दिवस",0);ev(10,25,"Gyalpo Lhosar","ग्याल्पो ल्होसार",1);ev(11,7,"Fagu Purnima","फागु पूर्णिमा",1);ev(11,23,"Ghode Jatra","घोडेजात्रा",0);

// Events are only added for BS year 2083, month index 0-11.
export function eventsOn(y: number, m: number, d: number): PatroEvent[] {
  return y === 2083 ? EV[m + "-" + d] || [] : [];
}
