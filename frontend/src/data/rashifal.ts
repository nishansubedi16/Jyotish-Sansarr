import type { Bilingual } from "../types/api.ts";

// Sample one-line forecasts for the dashboard. Replace with real daily rashifal later.
export const RASHIFAL_LINES: Bilingual[] = [
  { en: "A good day to start something new.", ne: "नयाँ काम सुरु गर्न राम्रो दिन।" },
  { en: "Talk to family; good news may come.", ne: "परिवारसँग कुरा गर्नुहोस्; राम्रो खबर आउन सक्छ।" },
  { en: "Be patient at work. Results come by evening.", ne: "काममा धैर्य राख्नुहोस्। साँझसम्म नतिजा आउँछ।" },
  { en: "Money matters need care today.", ne: "आज आर्थिक कुरामा सावधानी चाहिन्छ।" },
  { en: "A friend can help you with a decision.", ne: "कुनै साथीले निर्णयमा सहयोग गर्न सक्छ।" },
  { en: "Take time to rest. Health comes first.", ne: "आराम गर्नुहोस्। स्वास्थ्य पहिलो हो।" },
  { en: "Learning something new brings joy.", ne: "नयाँ कुरा सिक्दा आनन्द मिल्छ।" },
  { en: "A short trip or visit looks lucky.", ne: "छोटो यात्रा वा भेटघाट शुभ देखिन्छ।" },
];

/** The same sign gets a different line each day */
export function rashifalFor(signIndex: number, dayNumber: number): Bilingual {
  return RASHIFAL_LINES[(signIndex * 3 + dayNumber) % RASHIFAL_LINES.length];
}
