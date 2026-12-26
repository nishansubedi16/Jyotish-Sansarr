import type { Bilingual } from "../types/api.ts";

// Text for the Premium page. Change plans, prices and benefits here.
// (The real prices are in context/PremiumContext.tsx and, later, in the backend.)

const b = (en: string, ne: string): Bilingual => ({ en, ne });

export const FREE_FEATURES: Bilingual[] = [
  b("Short kundali summary", "छोटो कुण्डली सारांश"),
  b("Save your kundalis", "आफ्ना कुण्डली सुरक्षित गर्नुहोस्"),
  b("Nepali Patro and daily Panchanga", "नेपाली पात्रो र दैनिक पञ्चाङ्ग"),
  b("Ask the astrologer (reply by email)", "ज्योतिषलाई सोध्नुहोस् (इमेलमा जवाफ)"),
];

export const MONTHLY_FEATURES: Bilingual[] = [
  b("Everything in Free", "निःशुल्क योजनाका सबै सुविधा"),
  b("Unlimited full detailed kundalis", "असीमित पूर्ण विस्तृत कुण्डली"),
  b("One printed kundali every month", "हरेक महिना एउटा प्रिन्ट गरिएको कुण्डली"),
  b("Priority appointment booking", "अपोइन्टमेन्टमा प्राथमिकता"),
  b("Replies within 24 hours", "२४ घण्टाभित्र जवाफ"),
];

export const YEARLY_FEATURES: Bilingual[] = [
  b("Everything in Monthly", "मासिक योजनाका सबै सुविधा"),
  b("Save about 30% compared to monthly", "मासिकभन्दा करिब ३०% बचत"),
  b("One price for the whole year", "वर्षभरि एउटै मूल्य"),
];

export const BENEFITS: { icon: string; title: Bilingual; text: Bilingual }[] = [
  { icon: "📜", title: b("Unlimited full kundalis", "असीमित पूर्ण कुण्डली"), text: b("Unlock full details for every kundali, with no Rs 200 charge each time.", "हरेक कुण्डलीको पूर्ण विवरण खोल्नुहोस्, हरेक पटक रु २०० तिर्नु पर्दैन।") },
  { icon: "🖨️", title: b("Monthly printed kundali", "मासिक प्रिन्ट कुण्डली"), text: b("One printed kundali every month, included in your plan.", "हरेक महिना एउटा प्रिन्ट गरिएको कुण्डली योजनामै समावेश।") },
  { icon: "📅", title: b("Priority appointments", "प्राथमिकतामा अपोइन्टमेन्ट"), text: b("Choose your time slot before other users.", "अरू प्रयोगकर्ताभन्दा पहिले आफ्नो समय छान्नुहोस्।") },
  { icon: "💬", title: b("Faster replies", "छिटो जवाफ"), text: b("Your questions get an answer within 24 hours.", "तपाईंका प्रश्नको जवाफ २४ घण्टाभित्र आउँछ।") },
  { icon: "🔔", title: b("Panchanga reminders", "पञ्चाङ्ग सम्झना"), text: b("Daily tithi and festival reminders in your account.", "खातामा दैनिक तिथि र पर्वको सम्झना।") },
  { icon: "🐄", title: b("Helps Gau Mata", "गौ माताको सेवा"), text: b("Every payment goes to the care of Gau Mata.", "हरेक भुक्तानी गौ माताको सेवामा जान्छ।") },
];

export const FAQ: { q: Bilingual; a: Bilingual }[] = [
  { q: b("Can I cancel any time?", "के म जुनसुकै बेला रद्द गर्न सक्छु?"), a: b("Yes. The monthly plan can be cancelled at any time and stays active until the end of the period you paid for.", "सक्नुहुन्छ। मासिक योजना जुनसुकै बेला रद्द गर्न सकिन्छ र तिरेको अवधि सकिएसम्म चालू रहन्छ।") },
  { q: b("How do I pay?", "भुक्तानी कसरी गर्ने?"), a: b("eSewa and Khalti are coming soon. Right now payment is a demo and no money is taken.", "eSewa र Khalti छिट्टै आउँदैछन्। अहिले भुक्तानी डेमो मात्र हो र कुनै रकम काटिँदैन।") },
  { q: b("Where does the money go?", "रकम कहाँ जान्छ?"), a: b("Every rupee we receive is donated to Gau Mata.", "हामीले प्राप्त गर्ने हरेक रुपैयाँ गौ माताको सेवामा दान गरिन्छ।") },
];
