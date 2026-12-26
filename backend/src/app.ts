import express from "express";
import type { NextFunction, Request, Response } from "express";
import cors from "cors";
import { env } from "./config/env.js";
import auth from "./routes/auth.js";
import books from "./routes/books.js";
import kundali from "./routes/kundali.js";
import appointments from "./routes/appointments.js";
import orders from "./routes/orders.js";
import premium from "./routes/premium.js";
import contact from "./routes/contact.js";
import admin from "./routes/admin.js";
import astrologer from "./routes/astrologer.js";
import questions from "./routes/questions.js";

const app = express();
app.use(cors({ origin: env.clientUrl }));
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", auth);
app.use("/api/books", books);
app.use("/api/kundali", kundali);
app.use("/api/appointments", appointments);
app.use("/api/orders", orders);
app.use("/api/premium", premium);
app.use("/api/contact", contact);
app.use("/api/admin", admin);
app.use("/api/astrologer", astrologer);
app.use("/api/questions", questions);

app.use((_req, res) => res.status(404).json({ message: "Not found" }));
app.use((err: Error & { status?: number }, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || "Server error" });
});

export default app;
