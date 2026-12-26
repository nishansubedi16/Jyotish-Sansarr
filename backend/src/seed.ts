import { connectDB, db } from "./config/db.js";
import { Book } from "./entities/index.js";

const books = [
  { titleEn: "Vedic Astrology Basics", titleNe: "वैदिक ज्योतिष परिचय", descriptionEn: "A simple start to grahas, rashis and houses.", descriptionNe: "ग्रह, राशि र भावको सरल परिचय।", author: "Astrologer Name 1", price: 450, stock: 20 },
  { titleEn: "Understanding Your Kundali", titleNe: "आफ्नो कुण्डली बुझ्ने तरिका", descriptionEn: "Read your own birth chart step by step.", descriptionNe: "आफ्नै जन्मकुण्डली चरणबद्ध रूपमा पढ्न सिक्नुहोस्।", author: "Astrologer Name 1", price: 550, stock: 15 },
  { titleEn: "Muhurta and Vastu Guide", titleNe: "मुहूर्त र वास्तु मार्गदर्शन", descriptionEn: "Choose the right time and place for new beginnings.", descriptionNe: "नयाँ सुरुवातका लागि सही समय र स्थान छान्नुहोस्।", author: "Astrologer Name 2", price: 350, stock: 30 },
  { titleEn: "Graha Shanti and Remedies", titleNe: "ग्रह शान्ति र उपाय", descriptionEn: "Simple, practical remedies for each graha.", descriptionNe: "हरेक ग्रहका सरल र व्यावहारिक उपाय।", author: "Astrologer Name 2", price: 300, stock: 25 },
];

await connectDB();
const repo = db.getRepository(Book);
await repo.createQueryBuilder().delete().from(Book).execute(); // old order lines keep their text; their book link becomes empty
for (const b of books) await repo.save(repo.create(b)); // one by one so ids keep this order
console.log(`Seeded ${books.length} books`);
await db.destroy();
