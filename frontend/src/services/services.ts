// Every backend call the pages use, with its types.
import { api } from "./client.ts";
import type {
  Appointment, AuthResponse, Book, KundaliInput, KundaliResult, Order, PlanId, SavedKundali, Subscription, User,
} from "../types/api.ts";

export const authApi = {
  login: (email: string, password: string) => api<AuthResponse>("POST", "/auth/login", { email, password }),
  register: (name: string, email: string, password: string) =>
    api<AuthResponse>("POST", "/auth/register", { name, email, password }),
  me: () => api<{ user: User }>("GET", "/auth/me"),
};

export const bookApi = {
  list: () => api<Book[]>("GET", "/books"),
};

export const kundaliApi = {
  generate: (input: KundaliInput, save = false) =>
    api<{ result: KundaliResult }>("POST", "/kundali", save ? { ...input, save: true } : input),
  mine: () => api<SavedKundali[]>("GET", "/kundali/mine"),
  remove: (id: string) => api("DELETE", "/kundali/" + id),
};

export const appointmentApi = {
  takenSlots: (date: string, astrologerId:number) => api<string[]>("GET", "/appointments/slots?date=" + date + "&astrologerId="+astrologerId),
  book: (date: string, slot: string, astrologerId:number) => api("POST", "/appointments", { type: "video", date, slot, astrologerId }),
  mine: () => api<Appointment[]>("GET", "/appointments/mine"),
};

export const orderApi = {
  create: (items: { bookId: string; qty: number }[]) => api<Order>("POST", "/orders", { items }),
  mine: () => api<Order[]>("GET", "/orders/mine"),
};

export const premiumApi = {
  mine: () => api<{ subscription: Subscription | null }>("GET", "/premium/me"),
  subscribe: (plan: PlanId) => api<{ subscription: Subscription }>("POST", "/premium/subscribe", { plan }),
  cancel: () => api<{ subscription: Subscription }>("POST", "/premium/cancel"),
};

export type ContactSubject = "general" | "consultation" | "kundali" | "books" | "premium" | "feedback";

export const contactApi = {
  send: (data: { name: string; email: string; subject: ContactSubject; message: string }) =>
    api<{ ok: boolean }>("POST", "/contact", data),
};

export const astrologerApi = { approved: () => api<{id:number;name:string}[]>("GET", "/astrologer/public") };
