/**
 * Places for the "Place of birth" suggestions.
 * Each line: [English name, Nepali name, country key, latitude, longitude, other spellings (optional)]
 * To add a place, add one line to the right list below.
 */
export type Place = {
  en: string;
  ne: string;
  country: "nepal" | "india" | "world";
  countryEn: string;
  countryNe: string;
  lat: number;
  lon: number;
  alt?: string;
};

type Row = [string, string, number, number, string?];

const NEPAL: Row[] = [
  // Koshi
  ["Taplejung", "ताप्लेजुङ", 27.35, 87.67, "Phungling"],
  ["Panchthar", "पाँचथर", 27.15, 87.75, "Phidim"],
  ["Ilam", "इलाम", 26.91, 87.93],
  ["Jhapa", "झापा", 26.54, 88.09, "Chandragadhi"],
  ["Bhadrapur", "भद्रपुर", 26.54, 88.09],
  ["Birtamod", "बिर्तामोड", 26.64, 87.99],
  ["Damak", "दमक", 26.66, 87.7],
  ["Morang", "मोरङ", 26.6, 87.5],
  ["Biratnagar", "विराटनगर", 26.45, 87.28],
  ["Sunsari", "सुनसरी", 26.6, 87.15, "Inaruwa"],
  ["Itahari", "इटहरी", 26.66, 87.28],
  ["Dharan", "धरान", 26.81, 87.28],
  ["Dhankuta", "धनकुटा", 26.98, 87.34],
  ["Terhathum", "तेह्रथुम", 27.13, 87.55, "Myanglung"],
  ["Sankhuwasabha", "संखुवासभा", 27.37, 87.2, "Khandbari"],
  ["Bhojpur", "भोजपुर", 27.17, 87.05],
  ["Solukhumbu", "सोलुखुम्बु", 27.45, 86.58, "Salleri"],
  ["Lukla", "लुक्ला", 27.69, 86.73],
  ["Okhaldhunga", "ओखलढुङ्गा", 27.31, 86.5],
  ["Khotang", "खोटाङ", 27.21, 86.79, "Diktel"],
  ["Udayapur", "उदयपुर", 26.93, 86.7, "Gaighat Triyuga"],
  // Madhesh
  ["Saptari", "सप्तरी", 26.54, 86.75, "Rajbiraj"],
  ["Siraha", "सिराहा", 26.65, 86.21],
  ["Lahan", "लहान", 26.72, 86.48],
  ["Dhanusha", "धनुषा", 26.73, 85.92],
  ["Janakpur", "जनकपुर", 26.73, 85.92, "Janakpurdham"],
  ["Mahottari", "महोत्तरी", 26.65, 85.8, "Jaleshwar"],
  ["Sarlahi", "सर्लाही", 26.86, 85.56, "Malangwa"],
  ["Rautahat", "रौतहट", 26.77, 85.27, "Gaur"],
  ["Bara", "बारा", 27.03, 85.0, "Kalaiya"],
  ["Parsa", "पर्सा", 27.01, 84.88],
  ["Birgunj", "वीरगञ्ज", 27.01, 84.88],
  // Bagmati
  ["Sindhuli", "सिन्धुली", 27.26, 85.97, "Sindhulimadhi"],
  ["Ramechhap", "रामेछाप", 27.34, 86.08, "Manthali"],
  ["Dolakha", "दोलखा", 27.67, 86.05, "Charikot"],
  ["Sindhupalchok", "सिन्धुपाल्चोक", 27.78, 85.71, "Chautara"],
  ["Kavrepalanchok", "काभ्रेपलाञ्चोक", 27.62, 85.54, "Kavre Dhulikhel"],
  ["Dhulikhel", "धुलिखेल", 27.62, 85.54],
  ["Banepa", "बनेपा", 27.63, 85.52],
  ["Panauti", "पनौती", 27.58, 85.52],
  ["Nagarkot", "नगरकोट", 27.72, 85.52],
  ["Lalitpur", "ललितपुर", 27.67, 85.32, "Patan"],
  ["Bhaktapur", "भक्तपुर", 27.67, 85.43],
  ["Kathmandu", "काठमाडौं", 27.72, 85.32, "Katmandu"],
  ["Kirtipur", "कीर्तिपुर", 27.67, 85.28],
  ["Nuwakot", "नुवाकोट", 27.91, 85.16, "Bidur"],
  ["Rasuwa", "रसुवा", 28.11, 85.29, "Dhunche"],
  ["Dhading", "धादिङ", 27.87, 84.9, "Dhading Besi"],
  ["Makwanpur", "मकवानपुर", 27.43, 85.03],
  ["Hetauda", "हेटौंडा", 27.43, 85.03],
  ["Chitwan", "चितवन", 27.68, 84.43],
  ["Bharatpur", "भरतपुर", 27.68, 84.43],
  // Gandaki
  ["Gorkha", "गोरखा", 28.0, 84.63],
  ["Lamjung", "लमजुङ", 28.23, 84.37, "Besisahar"],
  ["Tanahun", "तनहुँ", 27.97, 84.28, "Damauli"],
  ["Kaski", "कास्की", 28.21, 83.99],
  ["Pokhara", "पोखरा", 28.21, 83.99],
  ["Manang", "मनाङ", 28.55, 84.24, "Chame"],
  ["Mustang", "मुस्ताङ", 28.78, 83.72, "Jomsom"],
  ["Myagdi", "म्याग्दी", 28.35, 83.57, "Beni"],
  ["Parbat", "पर्वत", 28.22, 83.68, "Kushma"],
  ["Baglung", "बाग्लुङ", 28.27, 83.59],
  ["Syangja", "स्याङ्जा", 28.1, 83.87, "Putalibazar"],
  ["Nawalpur", "नवलपुर", 27.65, 84.12, "Kawasoti"],
  // Lumbini
  ["Parasi", "परासी", 27.51, 83.67, "Nawalparasi"],
  ["Rupandehi", "रुपन्देही", 27.5, 83.45],
  ["Bhairahawa", "भैरहवा", 27.5, 83.45, "Siddharthanagar"],
  ["Butwal", "बुटवल", 27.7, 83.45],
  ["Lumbini", "लुम्बिनी", 27.47, 83.28],
  ["Kapilvastu", "कपिलवस्तु", 27.54, 83.05, "Taulihawa"],
  ["Palpa", "पाल्पा", 27.87, 83.55, "Tansen"],
  ["Arghakhanchi", "अर्घाखाँची", 27.95, 83.15, "Sandhikharka"],
  ["Gulmi", "गुल्मी", 28.07, 83.25, "Tamghas"],
  ["Pyuthan", "प्युठान", 28.1, 82.85],
  ["Rolpa", "रोल्पा", 28.12, 82.62, "Liwang"],
  ["Eastern Rukum", "पूर्वी रुकुम", 28.62, 82.62, "Rukumkot"],
  ["Dang", "दाङ", 28.04, 82.48, "Ghorahi"],
  ["Tulsipur", "तुलसीपुर", 28.13, 82.3],
  ["Banke", "बाँके", 28.05, 81.62, "Nepalgunj"],
  ["Nepalgunj", "नेपालगञ्ज", 28.05, 81.62],
  ["Bardiya", "बर्दिया", 28.21, 81.34, "Gulariya"],
  // Karnali
  ["Western Rukum", "पश्चिमी रुकुम", 28.63, 82.2, "Musikot"],
  ["Salyan", "सल्यान", 28.38, 82.17],
  ["Surkhet", "सुर्खेत", 28.6, 81.63, "Birendranagar"],
  ["Dailekh", "दैलेख", 28.85, 81.71],
  ["Jajarkot", "जाजरकोट", 28.7, 82.19],
  ["Dolpa", "डोल्पा", 28.95, 82.9, "Dunai"],
  ["Jumla", "जुम्ला", 29.27, 82.18],
  ["Kalikot", "कालिकोट", 29.14, 81.62, "Manma"],
  ["Mugu", "मुगु", 29.51, 82.1, "Gamgadhi"],
  ["Humla", "हुम्ला", 29.97, 81.82, "Simikot"],
  // Sudurpashchim
  ["Bajura", "बाजुरा", 29.45, 81.48, "Martadi"],
  ["Bajhang", "बझाङ", 29.55, 81.22, "Chainpur"],
  ["Achham", "अछाम", 29.05, 81.25, "Mangalsen"],
  ["Doti", "डोटी", 29.26, 80.94, "Dipayal"],
  ["Kailali", "कैलाली", 28.69, 80.59],
  ["Dhangadhi", "धनगढी", 28.69, 80.59],
  ["Kanchanpur", "कञ्चनपुर", 28.97, 80.18],
  ["Mahendranagar", "महेन्द्रनगर", 28.97, 80.18, "Bhimdatta"],
  ["Dadeldhura", "डडेल्धुरा", 29.3, 80.58],
  ["Baitadi", "बैतडी", 29.52, 80.55],
  ["Darchula", "दार्चुला", 29.85, 80.55, "Khalanga"],
];

const INDIA: Row[] = [
  ["Delhi", "दिल्ली", 28.61, 77.21, "New Delhi"],
  ["Mumbai", "मुम्बई", 19.08, 72.88, "Bombay"],
  ["Kolkata", "कोलकाता", 22.57, 88.36, "Calcutta"],
  ["Chennai", "चेन्नई", 13.08, 80.27, "Madras"],
  ["Bengaluru", "बेंगलुरु", 12.97, 77.59, "Bangalore"],
  ["Hyderabad", "हैदराबाद", 17.39, 78.49],
  ["Ahmedabad", "अहमदाबाद", 23.02, 72.57],
  ["Pune", "पुणे", 18.52, 73.86],
  ["Surat", "सुरत", 21.17, 72.83],
  ["Jaipur", "जयपुर", 26.91, 75.79],
  ["Lucknow", "लखनउ", 26.85, 80.95],
  ["Kanpur", "कानपुर", 26.45, 80.35],
  ["Varanasi", "वाराणसी", 25.32, 82.97, "Banaras Kashi"],
  ["Prayagraj", "प्रयागराज", 25.44, 81.85, "Allahabad"],
  ["Ayodhya", "अयोध्या", 26.8, 82.2],
  ["Gorakhpur", "गोरखपुर", 26.76, 83.37],
  ["Mathura", "मथुरा", 27.49, 77.67],
  ["Patna", "पटना", 25.59, 85.14],
  ["Muzaffarpur", "मुजफ्फरपुर", 26.12, 85.39],
  ["Darbhanga", "दरभंगा", 26.15, 85.9],
  ["Raxaul", "रक्सौल", 26.98, 84.85],
  ["Katihar", "कटिहार", 25.54, 87.57],
  ["Ranchi", "राँची", 23.34, 85.31],
  ["Siliguri", "सिलिगुडी", 26.73, 88.4],
  ["Darjeeling", "दार्जिलिङ", 27.04, 88.26],
  ["Gangtok", "गान्तोक", 27.33, 88.61],
  ["Guwahati", "गुवाहाटी", 26.14, 91.74],
  ["Bhubaneswar", "भुवनेश्वर", 20.3, 85.82],
  ["Puri", "पुरी", 19.81, 85.83],
  ["Bhopal", "भोपाल", 23.26, 77.41],
  ["Indore", "इन्दौर", 22.72, 75.86],
  ["Ujjain", "उज्जैन", 23.18, 75.78],
  ["Nagpur", "नागपुर", 21.15, 79.09],
  ["Haridwar", "हरिद्वार", 29.95, 78.16],
  ["Rishikesh", "ऋषिकेश", 30.09, 78.27],
  ["Dehradun", "देहरादुन", 30.32, 78.03],
  ["Chandigarh", "चण्डीगढ", 30.73, 76.78],
  ["Amritsar", "अमृतसर", 31.63, 74.87],
  ["Kochi", "कोच्चि", 9.93, 76.27, "Cochin"],
  ["Thiruvananthapuram", "तिरुवनन्तपुरम", 8.52, 76.94, "Trivandrum"],
];

const WORLD: Row[] = [
  ["Dhaka", "ढाका", 23.81, 90.41, "Bangladesh"],
  ["Thimphu", "थिम्फु", 27.47, 89.64, "Bhutan"],
  ["Colombo", "कोलम्बो", 6.93, 79.86, "Sri Lanka"],
  ["Karachi", "कराँची", 24.86, 67.01, "Pakistan"],
  ["Islamabad", "इस्लामाबाद", 33.68, 73.05, "Pakistan"],
  ["Lhasa", "ल्हासा", 29.65, 91.12, "Tibet China"],
  ["Dubai", "दुबई", 25.2, 55.27, "UAE"],
  ["Abu Dhabi", "अबु धाबी", 24.45, 54.38, "UAE"],
  ["Doha", "दोहा", 25.29, 51.53, "Qatar"],
  ["Riyadh", "रियाद", 24.71, 46.68, "Saudi Arabia"],
  ["Kuwait City", "कुवेत सिटी", 29.38, 47.99, "Kuwait"],
  ["Muscat", "मस्कट", 23.59, 58.41, "Oman"],
  ["Manama", "मनामा", 26.23, 50.59, "Bahrain"],
  ["Kuala Lumpur", "क्वालालम्पुर", 3.14, 101.69, "Malaysia"],
  ["Singapore", "सिंगापुर", 1.35, 103.82],
  ["Bangkok", "बैंकक", 13.76, 100.5, "Thailand"],
  ["Hong Kong", "हङकङ", 22.32, 114.17],
  ["Tokyo", "टोकियो", 35.68, 139.69, "Japan"],
  ["Seoul", "सोल", 37.57, 126.98, "South Korea"],
  ["London", "लन्डन", 51.51, -0.13, "UK"],
  ["Manchester", "म्यानचेस्टर", 53.48, -2.24, "UK"],
  ["Paris", "पेरिस", 48.86, 2.35, "France"],
  ["Berlin", "बर्लिन", 52.52, 13.4, "Germany"],
  ["New York", "न्युयोर्क", 40.71, -74.01, "USA"],
  ["Washington DC", "वासिङ्टन डिसी", 38.91, -77.04, "USA"],
  ["Chicago", "सिकागो", 41.88, -87.63, "USA"],
  ["Houston", "ह्युस्टन", 29.76, -95.37, "USA"],
  ["Dallas", "डलास", 32.78, -96.8, "USA"],
  ["San Francisco", "सान फ्रान्सिस्को", 37.77, -122.42, "USA"],
  ["Los Angeles", "लस एन्जलस", 34.05, -118.24, "USA"],
  ["Toronto", "टोरन्टो", 43.65, -79.38, "Canada"],
  ["Vancouver", "भ्यानकुभर", 49.28, -123.12, "Canada"],
  ["Sydney", "सिड्नी", -33.87, 151.21, "Australia"],
  ["Melbourne", "मेलबर्न", -37.81, 144.96, "Australia"],
  ["Auckland", "अकल्यान्ड", -36.85, 174.76, "New Zealand"],
];

const make = (rows: Row[], country: Place["country"], countryEn: string, countryNe: string): Place[] =>
  rows.map(([en, ne, lat, lon, alt]) => ({ en, ne, country, countryEn, countryNe, lat, lon, alt }));

export const PLACES: Place[] = [
  ...make(NEPAL, "nepal", "Nepal", "नेपाल"),
  ...make(INDIA, "india", "India", "भारत"),
  ...make(WORLD, "world", "", ""),
];

/** Label written into the box when a place is picked, e.g. "Kathmandu, Nepal" */
export function placeLabel(p: Place, lang: "en" | "ne"): string {
  const name = lang === "en" ? p.en : p.ne;
  const c = lang === "en" ? p.countryEn : p.countryNe;
  return c ? `${name}, ${c}` : name;
}

/** Up to `max` places whose name starts with (or contains) what the person typed, in English or Nepali. */
export function searchPlaces(query: string, max = 6): Place[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];
  const starts: Place[] = [];
  const has: Place[] = [];
  for (const p of PLACES) {
    const names = [p.en.toLowerCase(), p.ne, (p.alt ?? "").toLowerCase()];
    const words = names.join(" ").split(/\s+/);
    if (names.some((x) => x.startsWith(q)) || words.some((w) => w.startsWith(q))) starts.push(p);
    else if (names.some((x) => x.includes(q))) has.push(p);
  }
  return [...starts, ...has].slice(0, max);
}
