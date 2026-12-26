import type { Bilingual } from "../types/api.ts";

export interface Mantra {
  /** Which god or planet the day belongs to */
  deity: Bilingual;
  sanskrit: string;
  /** Roman letters, to read it aloud */
  roman: string;
  meaning: Bilingual;
}

// One mantra for each weekday. Index 0 = Sunday ... 6 = Saturday.
export const MANTRAS: Mantra[] = [
  { deity: { en: "Surya, the Sun", ne: "सूर्य" }, sanskrit: "ॐ घृणि सूर्याय नमः", roman: "Om Ghrini Suryaya Namah", meaning: { en: "I bow to the Sun, the giver of light and energy.", ne: "प्रकाश र ऊर्जा दिने सूर्यलाई नमन।" } },
  { deity: { en: "Shiva, the Moon's lord", ne: "शिव" }, sanskrit: "ॐ नमः शिवाय", roman: "Om Namah Shivaya", meaning: { en: "I bow to Shiva, the calm within everyone.", ne: "सबैभित्रको शान्त स्वरूप शिवलाई नमन।" } },
  { deity: { en: "Hanuman", ne: "हनुमान" }, sanskrit: "ॐ हं हनुमते नमः", roman: "Om Han Hanumate Namah", meaning: { en: "I bow to Hanuman, the giver of strength and courage.", ne: "बल र साहस दिने हनुमानलाई नमन।" } },
  { deity: { en: "Ganesha", ne: "गणेश" }, sanskrit: "ॐ गं गणपतये नमः", roman: "Om Gam Ganapataye Namah", meaning: { en: "I bow to Ganesha, the remover of obstacles.", ne: "विघ्न हटाउने गणेशलाई नमन।" } },
  { deity: { en: "Brihaspati, Guru", ne: "बृहस्पति" }, sanskrit: "ॐ बृहस्पतये नमः", roman: "Om Brihaspataye Namah", meaning: { en: "I bow to Guru, the giver of wisdom and good fortune.", ne: "ज्ञान र सौभाग्य दिने गुरुलाई नमन।" } },
  { deity: { en: "Lakshmi", ne: "लक्ष्मी" }, sanskrit: "ॐ श्रीं महालक्ष्म्यै नमः", roman: "Om Shreem Mahalakshmyai Namah", meaning: { en: "I bow to Lakshmi, the giver of prosperity.", ne: "समृद्धि दिने लक्ष्मीलाई नमन।" } },
  { deity: { en: "Shani, Saturn", ne: "शनि" }, sanskrit: "ॐ शं शनैश्चराय नमः", roman: "Om Sham Shanaishcharaya Namah", meaning: { en: "I bow to Shani, the teacher of patience and discipline.", ne: "धैर्य र अनुशासन सिकाउने शनिलाई नमन।" } },
];
