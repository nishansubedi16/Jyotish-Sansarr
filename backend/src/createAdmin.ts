import bcrypt from "bcryptjs";
import { connectDB, db } from "./config/db.js";
import { User } from "./entities/index.js";
const name = process.env.ADMIN_NAME?.trim();
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!name || !email || !password || password.length < 12) throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters).");
await connectDB();
try {
  const repo = db.getRepository(User);
  const existing = await repo.findOneBy({ email });
  if (existing) {
    if (existing.role !== "admin") throw new Error("This email already belongs to a non-admin account. Choose a different email.");
    console.log("This administrator account already exists.");
  } else {
    await repo.save(repo.create({ name, email, password: await bcrypt.hash(password, 12), role: "admin", astrologerStatus: null, isVerified: true }));
    console.log(`Administrator account created for ${email}`);
  }
} finally { await db.destroy(); }
