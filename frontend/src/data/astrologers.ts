import type { Bilingual } from "../types/api.ts";

export interface Astrologer {
  name: Bilingual;
  /** The name the backend stores on books */
  key: string;
  icon: string;
  role: Bilingual;
  about: Bilingual;
  chips: Bilingual[];
  /** "By ... · 15+ years" line shown on books */
  byLine: Bilingual;
  /** Years of experience (shown on the detail page) */
  years: number;
  /** Sample rating out of 5 and number of reviews */
  rating: number;
  reviews: number;
  /** Languages the astrologer speaks */
  speaks: Bilingual[];
}

// Sample astrologers. Replace with real people later.
export const ASTROLOGERS: Astrologer[] = [
  {
    key: "Astrologer Name 1",
    icon: "🪔",
    name: { en: "Astrologer Name 1", ne: "ज्योतिषको नाम १" },
    role: { en: "Vedic astrologer · 15+ years of experience", ne: "वैदिक ज्योतिषी · १५+ वर्षको अनुभव" },
    about: { en: "Guides families through marriage, career and big life decisions with clear and honest advice.", ne: "विवाह, करिअर र जीवनका ठूला निर्णयमा परिवारलाई स्पष्ट र इमानदार सल्लाह दिन्छन्।" },
    chips: [
      { en: "Kundali reading", ne: "कुण्डली पढाइ" },
      { en: "Marriage matching", ne: "विवाह मिलान" },
      { en: "Remedies", ne: "उपाय" },
    ],
    byLine: { en: "By Astrologer Name 1 · 15+ years of experience", ne: "लेखक: ज्योतिषको नाम १ · १५+ वर्षको अनुभव" },
    years: 15,
    rating: 4.9,
    reviews: 48,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 2",
    icon: "🌙",
    name: { en: "Astrologer Name 2", ne: "ज्योतिषको नाम २" },
    role: { en: "Muhurta and vastu expert · 10+ years of experience", ne: "मुहूर्त र वास्तु विशेषज्ञ · १०+ वर्षको अनुभव" },
    about: { en: "Helps people choose the right time and place for new beginnings, from a new home to a new business.", ne: "नयाँ घरदेखि नयाँ व्यवसायसम्म, नयाँ सुरुवातका लागि सही समय र स्थान छान्न मद्दत गर्छन्।" },
    chips: [
      { en: "Muhurta", ne: "मुहूर्त" },
      { en: "Vastu", ne: "वास्तु" },
      { en: "Career guidance", ne: "करिअर मार्गदर्शन" },
    ],
    byLine: { en: "By Astrologer Name 2 · 10+ years of experience", ne: "लेखक: ज्योतिषको नाम २ · १०+ वर्षको अनुभव" },
    years: 10,
    rating: 4.8,
    reviews: 31,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 3",
    icon: "🔱",
    name: { en: "Astrologer Name 3", ne: "ज्योतिषको नाम ३" },
    role: { en: "Numerology and palmistry guide · 12+ years of experience", ne: "अंकशास्त्र र हस्तरेखा मार्गदर्शक · १२+ वर्षको अनुभव" },
    about: { en: "Explains numbers and the lines of the hand in simple words, so you understand your strengths and the path ahead.", ne: "अंक र हातका रेखाहरू सरल भाषामा बुझाएर तपाईंको क्षमता र अगाडिको बाटो स्पष्ट पार्छन्।" },
    chips: [
      { en: "Numerology", ne: "अंकशास्त्र" },
      { en: "Palmistry", ne: "हस्तरेखा" },
      { en: "Name advice", ne: "नाम सल्लाह" },
    ],
    byLine: { en: "By Astrologer Name 3 · 12+ years of experience", ne: "लेखक: ज्योतिषको नाम ३ · १२+ वर्षको अनुभव" },
    years: 12,
    rating: 4.7,
    reviews: 26,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 4",
    icon: "⭐",
    name: { en: "Astrologer Name 4", ne: "ज्योतिषको नाम ४" },
    role: { en: "Graha shanti and pooja specialist · 20+ years of experience", ne: "ग्रह शान्ति र पूजा विशेषज्ञ · २०+ वर्षको अनुभव" },
    about: { en: "Guides you through poojas, mantras and gemstones that suit your kundali, with care for each family's traditions.", ne: "प्रत्येक परिवारको परम्परालाई सम्मान गर्दै तपाईंको कुण्डलीअनुसार पूजा, मन्त्र र रत्न सुझाउँछन्।" },
    chips: [
      { en: "Graha shanti", ne: "ग्रह शान्ति" },
      { en: "Pooja", ne: "पूजा" },
      { en: "Gemstones", ne: "रत्न" },
    ],
    byLine: { en: "By Astrologer Name 4 · 20+ years of experience", ne: "लेखक: ज्योतिषको नाम ४ · २०+ वर्षको अनुभव" },
    years: 20,
    rating: 4.9,
    reviews: 64,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 5",
    icon: "🌟",
    name: { en: "Astrologer Name 5", ne: "ज्योतिषको नाम ५" },
    role: { en: "Child and education guidance · 8+ years of experience", ne: "बालबालिका र शिक्षा मार्गदर्शन · ८+ वर्षको अनुभव" },
    about: { en: "Helps parents and students choose the right studies and naming time, based on the child's birth chart.", ne: "बच्चाको जन्मकुण्डलीका आधारमा अभिभावक र विद्यार्थीलाई सही अध्ययन र नामकरण समय छान्न मद्दत गर्छन्।" },
    chips: [
      { en: "Education", ne: "शिक्षा" },
      { en: "Child kundali", ne: "बाल कुण्डली" },
      { en: "Naming ceremony", ne: "नामकरण" },
    ],
    byLine: { en: "By Astrologer Name 5 · 8+ years of experience", ne: "लेखक: ज्योतिषको नाम ५ · ८+ वर्षको अनुभव" },
    years: 8,
    rating: 4.6,
    reviews: 18,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 6",
    icon: "🕉️",
    name: { en: "Astrologer Name 6", ne: "ज्योतिषको नाम ६" },
    role: { en: "Tantra and mantra guide · 14+ years of experience", ne: "तन्त्र र मन्त्र मार्गदर्शक · १४+ वर्षको अनुभव" },
    about: { en: "Teaches simple daily mantras and practices that bring calm, focus and protection to your home.", ne: "घरमा शान्ति, एकाग्रता र सुरक्षा ल्याउने सरल दैनिक मन्त्र र साधना सिकाउँछन्।" },
    chips: [
      { en: "Mantra", ne: "मन्त्र" },
      { en: "Meditation", ne: "ध्यान" },
      { en: "Protection", ne: "सुरक्षा" },
    ],
    byLine: { en: "By Astrologer Name 6 · 14+ years of experience", ne: "लेखक: ज्योतिषको नाम ६ · १४+ वर्षको अनुभव" },
    years: 14,
    rating: 4.8,
    reviews: 39,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 7",
    icon: "🪐",
    name: { en: "Astrologer Name 7", ne: "ज्योतिषको नाम ७" },
    role: { en: "Planetary transit expert · 16+ years of experience", ne: "ग्रह गोचर विशेषज्ञ · १६+ वर्षको अनुभव" },
    about: { en: "Explains how the moving planets affect your year, and which months are best to act or to wait.", ne: "चलिरहेका ग्रहले तपाईंको वर्षमा कस्तो असर पार्छन् र कुन महिना काम गर्न वा पर्खन उत्तम हुन्छ भनेर बुझाउँछन्।" },
    chips: [
      { en: "Gochar", ne: "गोचर" },
      { en: "Yearly forecast", ne: "वार्षिक फल" },
      { en: "Sade Sati", ne: "साढेसाती" },
    ],
    byLine: { en: "By Astrologer Name 7 · 16+ years of experience", ne: "लेखक: ज्योतिषको नाम ७ · १६+ वर्षको अनुभव" },
    years: 16,
    rating: 4.7,
    reviews: 42,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 8",
    icon: "💍",
    name: { en: "Astrologer Name 8", ne: "ज्योतिषको नाम ८" },
    role: { en: "Marriage and relationship advisor · 18+ years of experience", ne: "विवाह र सम्बन्ध सल्लाहकार · १८+ वर्षको अनुभव" },
    about: { en: "Matches kundalis with care and gives honest advice for couples and families before an important step.", ne: "ध्यानपूर्वक कुण्डली मिलान गरी महत्त्वपूर्ण निर्णयअघि जोडी र परिवारलाई इमानदार सल्लाह दिन्छन्।" },
    chips: [
      { en: "Kundali matching", ne: "कुण्डली मिलान" },
      { en: "Relationships", ne: "सम्बन्ध" },
      { en: "Family harmony", ne: "पारिवारिक मेल" },
    ],
    byLine: { en: "By Astrologer Name 8 · 18+ years of experience", ne: "लेखक: ज्योतिषको नाम ८ · १८+ वर्षको अनुभव" },
    years: 18,
    rating: 4.9,
    reviews: 57,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
  {
    key: "Astrologer Name 9",
    icon: "💼",
    name: { en: "Astrologer Name 9", ne: "ज्योतिषको नाम ९" },
    role: { en: "Career and business guide · 11+ years of experience", ne: "करिअर र व्यवसाय मार्गदर्शक · ११+ वर्षको अनुभव" },
    about: { en: "Helps you pick the right work, partners and starting time for a job change or a new business.", ne: "काम परिवर्तन वा नयाँ व्यवसायका लागि सही काम, साझेदार र सुरु गर्ने समय छान्न मद्दत गर्छन्।" },
    chips: [
      { en: "Career", ne: "करिअर" },
      { en: "Business", ne: "व्यवसाय" },
      { en: "Finance", ne: "आर्थिक" },
    ],
    byLine: { en: "By Astrologer Name 9 · 11+ years of experience", ne: "लेखक: ज्योतिषको नाम ९ · ११+ वर्षको अनुभव" },
    years: 11,
    rating: 4.6,
    reviews: 22,
    speaks: [{ en: "Nepali", ne: "नेपाली" }, { en: "English", ne: "अंग्रेजी" }],
  },
];

/** URL part for an astrologer, for example "astrologer-name-2" */
export function astrologerSlug(a: Astrologer): string {
  return a.key.toLowerCase().replace(/\s+/g, "-");
}

export function findAstrologer(slug: string | undefined): Astrologer | undefined {
  return ASTROLOGERS.find((a) => astrologerSlug(a) === slug);
}

/** Sample "About" text for the preview. Later each astrologer writes their own. */
export function sampleAbout(a: Astrologer): Bilingual[] {
  const chips = (lang: "en" | "ne") => a.chips.map((c) => c[lang].toLowerCase()).join(lang === "en" ? ", " : ", ");
  return [
    {
      en: `I am ${a.name.en}, an astrologer with more than ${a.years} years of experience in ${chips("en")}. I started this work to help families understand their charts in simple words and take decisions with confidence.`,
      ne: `म ${a.name.ne}, ${chips("ne")}मा ${a.years} वर्षभन्दा बढीको अनुभव भएको ज्योतिषी हुँ। परिवारलाई आफ्नो कुण्डली सरल भाषामा बुझाउन र आत्मविश्वासका साथ निर्णय लिन मद्दत गर्न मैले यो काम सुरु गरेको हुँ।`,
    },
    {
      en: `My work covers ${chips("en")}. I explain every reading in simple words and give honest advice, with simple remedies that fit your daily life. I believe astrology is not only about the future; it is a way to understand time, make good choices and find peace of mind. If you need guidance in any area of life, I am always with you.`,
      ne: `मेरो कामले ${chips("ne")} समेट्छ। म हरेक पढाइ सरल भाषामा बुझाउँछु र तपाईंको दैनिक जीवनसँग मिल्ने सरल उपायसहित इमानदार सल्लाह दिन्छु। ज्योतिष भविष्यको मात्र कुरा होइन; यो समय बुझ्ने, राम्रो निर्णय लिने र मनको शान्ति पाउने बाटो हो भन्ने मेरो विश्वास हो। जीवनको जुनसुकै क्षेत्रमा मार्गदर्शन चाहिए म सधैं तपाईंसँग छु।`,
    },
  ];
}

export function authorLine(author: string): Bilingual {
  const a = ASTROLOGERS.find((x) => x.key === author);
  return a ? a.byLine : { en: "By " + author, ne: "लेखक: " + author };
}
