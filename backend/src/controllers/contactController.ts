import { db } from "../config/db.js";
import { ContactMessage } from "../entities/index.js";
import type { ContactSubject } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";

const SUBJECTS: ContactSubject[] = ["general", "consultation", "kundali", "books", "premium", "feedback"];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple spam guard: at most 5 messages per hour from one address (kept in memory)
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const sent = new Map<string, number[]>();

// Public: anyone can send a message from the Contact us page
export const create = ah(async (req, res) => {
  const ip = req.ip || "unknown";
  const now = Date.now();
  const recent = (sent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return res.status(429).json({ message: "Too many messages. Please try again later." });

  const body = req.body ?? {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const subject = body.subject as ContactSubject;
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100) return res.status(400).json({ message: "Please enter your name" });
  if (!EMAIL.test(email) || email.length > 150) return res.status(400).json({ message: "Please enter a valid email address" });
  if (!SUBJECTS.includes(subject)) return res.status(400).json({ message: "Please choose a subject" });
  if (message.length < 10 || message.length > 2000)
    return res.status(400).json({ message: "Your message must be between 10 and 2000 characters" });

  const repo = db.getRepository(ContactMessage);
  await repo.save(repo.create({ name, email, subject, message }));
  recent.push(now);
  sent.set(ip, recent);
  return res.status(201).json({ ok: true });
});
