// Shapes of the data the backend sends.

export interface Bilingual {
  en: string;
  ne: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  mobileNumber?: string | null;
  profilePhoto?: string | null;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Book {
  _id: string;
  title: Bilingual;
  description: Bilingual;
  author: string;
  price: number;
}

export interface KundaliResult {
  lagna: Bilingual;
  moonSign: Bilingual;
  nakshatra: Bilingual;
  sample?: boolean;
}

export interface KundaliInput {
  name: string;
  gender: "female" | "male" | "other";
  dob: string; // YYYY-MM-DD
  tob: string; // HH:mm
  place: string;
}

export interface SavedKundali extends KundaliInput {
  _id: string;
  result: KundaliResult | null;
}

export interface OrderItem {
  book: string | null;
  title: Bilingual;
  price: number;
  qty: number;
}

export interface Order {
  _id: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
}

export type PlanId = "monthly" | "yearly";

export interface Subscription {
  plan: PlanId;
  status: "active" | "cancelled" | "expired";
  startedAt: string;
  endsAt: string;
}

export interface Appointment {
  _id: string;
  type: "text" | "video";
  /** YYYY-MM-DD */
  date: string;
  /** HH:mm */
  slot: string;
  status: "pending" | "confirmed" | "cancelled" | "rejected" | "completed";
  astrologerId?: number | null; astrologerName?: string | null;
}

export interface PublicAstrologer { id:number; name:string; mobileNumber?:string|null; profilePhoto?:string|null; yearsExperience?:number|null; expertise?:string|null; languages?:string|null; biography?:string|null; consultationFee?:number|null; availability?:string|null; astrologerStatus:string }
