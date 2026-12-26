import type { Book } from "../types/api.ts";

// Shown only when the backend has no books yet.
export const SAMPLE_BOOKS: Book[] = [
  { _id: "1", title: { en: "Vedic Astrology Basics", ne: "वैदिक ज्योतिष परिचय" }, description: { en: "A simple start to grahas, rashis and houses.", ne: "ग्रह, राशि र भावको सरल परिचय।" }, author: "Astrologer Name 1", price: 450 },
  { _id: "2", title: { en: "Understanding Your Kundali", ne: "आफ्नो कुण्डली बुझ्ने तरिका" }, description: { en: "Read your own birth chart step by step.", ne: "आफ्नै जन्मकुण्डली चरणबद्ध रूपमा पढ्न सिक्नुहोस्।" }, author: "Astrologer Name 1", price: 550 },
  { _id: "3", title: { en: "Muhurta and Vastu Guide", ne: "मुहूर्त र वास्तु मार्गदर्शन" }, description: { en: "Choose the right time and place for new beginnings.", ne: "नयाँ सुरुवातका लागि सही समय र स्थान छान्नुहोस्।" }, author: "Astrologer Name 2", price: 350 },
];
