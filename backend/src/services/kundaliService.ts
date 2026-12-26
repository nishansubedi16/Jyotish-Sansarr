const RASHI: [string, string][] = [
  ["Mesh", "मेष"], ["Vrishabha", "वृष"], ["Mithuna", "मिथुन"], ["Karka", "कर्कट"],
  ["Simha", "सिंह"], ["Kanya", "कन्या"], ["Tula", "तुला"], ["Vrishchika", "वृश्चिक"],
  ["Dhanu", "धनु"], ["Makara", "मकर"], ["Kumbha", "कुम्भ"], ["Meena", "मीन"],
];
const NAKSHATRA: [string, string][] = [
  ["Ashwini","अश्विनी"],["Bharani","भरणी"],["Krittika","कृत्तिका"],["Rohini","रोहिणी"],["Mrigashira","मृगशिरा"],["Ardra","आर्द्रा"],
  ["Punarvasu","पुनर्वसु"],["Pushya","पुष्य"],["Ashlesha","आश्लेषा"],["Magha","मघा"],["Purva Phalguni","पूर्वफाल्गुनी"],["Uttara Phalguni","उत्तरफाल्गुनी"],
  ["Hasta","हस्त"],["Chitra","चित्रा"],["Swati","स्वाती"],["Vishakha","विशाखा"],["Anuradha","अनुराधा"],["Jyeshtha","ज्येष्ठा"],
  ["Mula","मूल"],["Purva Ashadha","पूर्वाषाढा"],["Uttara Ashadha","उत्तराषाढा"],["Shravana","श्रवण"],["Dhanishta","धनिष्ठा"],
  ["Shatabhisha","शतभिषा"],["Purva Bhadrapada","पूर्वभाद्रपदा"],["Uttara Bhadrapada","उत्तरभाद्रपदा"],["Revati","रेवती"],
];
const nakshatra = (i: number) => ({ en: NAKSHATRA[i % 27][0], ne: NAKSHATRA[i % 27][1] });
const rashi = (i: number) => ({ en: RASHI[i % 12][0], ne: RASHI[i % 12][1] });

interface KundaliInput { dob: string; tob: string; place: string }

// SAMPLE ONLY. Replace with a real calculation (Swiss Ephemeris) or an astrology API
// such as Prokerala / AstrologyAPI. Keep the same return shape so the client keeps working.
export function calculateKundali({ dob, tob }: KundaliInput) {
  const seed = [...(dob + tob)].reduce((s, c) => s + c.charCodeAt(0), 0);
  return { lagna: rashi(seed), moonSign: rashi(seed * 7 + 3), nakshatra: nakshatra(seed * 3 + 1), sample: true };
}
