import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import type { Request, Response } from "express";
import { db, isDuplicate } from "../config/db.js";
import { env } from "../config/env.js";
import { User } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";

type U = { id: number; name: string; email: string; role: string };
const sign = (u: U) => jwt.sign({ id: u.id }, env.jwtSecret, { expiresIn: "7d" });
const pub = (u: User) => ({ id: u.id, name: u.name, email: u.email, role: u.role, astrologerStatus: u.astrologerStatus, isVerified: u.isVerified, mobileNumber: u.mobileNumber, profilePhoto: u.profilePhoto });

// Public registration is always a normal customer account.
export const register = ah(async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || typeof password !== "string" || password.length < 6)
    return res.status(400).json({ message: "Name, valid email and a password of 6+ characters are required" });
  const users = db.getRepository(User);
  try {
    const user = await users.save(users.create({ name: name.trim(), email: email.trim().toLowerCase(), password: await bcrypt.hash(password, 10), role: "user" }));
    return res.status(201).json({ token: sign(user), user: pub(user) });
  } catch (e) {
    if (isDuplicate(e)) return res.status(409).json({ message: "Email is already registered" });
    throw e;
  }
});

// Astrologers submit an application; no token is issued until an admin approves it.
export const registerAstrologer = ah(async (req, res) => {
  const { name, email, password, mobileNumber, profilePhoto, governmentIdDocument, qualificationDocument, experienceDocument, yearsExperience, expertise, languages, biography, consultationFee, availability, references } = req.body ?? {};
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email) || typeof password !== "string" || password.length < 8)
    return res.status(400).json({ message: "Name, valid email and a password of at least 8 characters are required" });
  if (typeof profilePhoto !== "string" || !/^data:image\/(png|jpeg|jpg);base64,/.test(profilePhoto) || profilePhoto.length > 2800000)
    return res.status(400).json({ message: "A JPG or PNG profile photo no larger than 2 MB is required" });
  if (typeof mobileNumber !== "string" || !mobileNumber.trim() || !String(yearsExperience ?? "").trim() || !String(expertise ?? "").trim() || !String(languages ?? "").trim() || !String(biography ?? "").trim() || !String(availability ?? "").trim() || !String(consultationFee ?? "").trim())
    return res.status(400).json({ message: "Please complete all required professional profile fields" });
  if (!Number.isFinite(Number(yearsExperience)) || Number(yearsExperience) < 0 || !Number.isFinite(Number(consultationFee)) || Number(consultationFee) < 0)
    return res.status(400).json({ message: "Experience and consultation fee must be valid non-negative numbers" });
  const validDocument = (value: unknown) => typeof value === "string" && /^data:(application\/pdf|image\/(png|jpeg|jpg));base64,/.test(value) && value.length <= 2800000;
  if (!validDocument(governmentIdDocument) || !validDocument(qualificationDocument))
    return res.status(400).json({ message: "A government-issued ID and qualification certificate (PDF, JPG or PNG, max 2 MB each) are required" });
  if (experienceDocument && !validDocument(experienceDocument))
    return res.status(400).json({ message: "Proof of experience must be a PDF, JPG or PNG no larger than 2 MB" });
  const users = db.getRepository(User);
  try {
    const user = await users.save(users.create({
      name: name.trim(), email: email.trim().toLowerCase(), password: await bcrypt.hash(password, 10),
      role: "astrologer", astrologerStatus: "pending", isVerified: false,
      mobileNumber: typeof mobileNumber === "string" ? mobileNumber : null,
      profilePhoto: typeof profilePhoto === "string" ? profilePhoto : null,
      governmentIdDocument: typeof governmentIdDocument === "string" ? governmentIdDocument : null,
      qualificationDocument: typeof qualificationDocument === "string" ? qualificationDocument : null,
      experienceDocument: typeof experienceDocument === "string" ? experienceDocument : null,
      yearsExperience: Number.isFinite(Number(yearsExperience)) ? Number(yearsExperience) : null,
      expertise: typeof expertise === "string" ? expertise : null, languages: typeof languages === "string" ? languages : null,
      biography: typeof biography === "string" ? biography : null,
      consultationFee: Number.isFinite(Number(consultationFee)) ? Number(consultationFee) : null,
      availability: typeof availability === "string" ? availability : null, references: typeof references === "string" ? references : null
    }));
    return res.status(201).json({ message: "Your application has been submitted. You can log in after an administrator approves it.", application: { id: user.id, name: user.name, email: user.email, status: user.astrologerStatus } });
  } catch (e) {
    if (isDuplicate(e)) return res.status(409).json({ message: "An account already uses this email" });
    throw e;
  }
});

export const login = ah(async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = email ? await db.getRepository(User).findOneBy({ email: String(email).trim().toLowerCase() }) : null;
  if (!user || !(await bcrypt.compare(password || "", user.password))) return res.status(401).json({ message: "Wrong email or password" });
  if (user.role === "astrologer" && user.astrologerStatus !== "approved") {
    const message = user.astrologerStatus === "rejected" ? "Your astrologer application was not approved. Please contact Jyotish Sansar support." : "Your astrologer application is awaiting Admin approval. You cannot log in yet.";
    return res.status(403).json({ message });
  }
  return res.json({ token: sign(user), user: pub(user) });
});

export const me = (req: Request, res: Response) => res.json({ user: pub(req.user as User) });


// Safe self-service profile fields for customers and administrators. Identity, role and approval fields are intentionally immutable here.
export const profile = ah(async (req, res) => {
  const u = await db.getRepository(User).findOneBy({ id: req.user!.id });
  if (!u) return res.status(404).json({ message: "Profile not found" });
  res.json({ id:u.id, name:u.name, email:u.email, role:u.role, mobileNumber:u.mobileNumber, profilePhoto:u.profilePhoto });
});

export const updateProfile = ah(async (req, res) => {
  const repo = db.getRepository(User);
  const u = await repo.findOneBy({ id: req.user!.id });
  if (!u) return res.status(404).json({ message: "Profile not found" });
  const body = req.body ?? {};
  if (body.name !== undefined) {
    if (typeof body.name !== "string" || !body.name.trim() || body.name.trim().length > 100) return res.status(400).json({ message: "Name must be between 1 and 100 characters" });
    u.name = body.name.trim();
  }
  if (body.mobileNumber !== undefined) {
    if (body.mobileNumber !== null && (typeof body.mobileNumber !== "string" || body.mobileNumber.length > 30)) return res.status(400).json({ message: "Mobile number is invalid" });
    u.mobileNumber = body.mobileNumber ? String(body.mobileNumber).trim() : null;
  }
  if (body.profilePhoto !== undefined) {
    const photo = body.profilePhoto;
    if (photo !== null && (typeof photo !== "string" || !/^data:image\/(png|jpeg|jpg|webp);base64,/.test(photo) || photo.length > 2800000)) return res.status(400).json({ message: "Choose a PNG, JPG or WebP image smaller than 2 MB" });
    u.profilePhoto = photo || null;
  }
  await repo.save(u);
  res.json({ id:u.id, name:u.name, email:u.email, role:u.role, mobileNumber:u.mobileNumber, profilePhoto:u.profilePhoto });
});
