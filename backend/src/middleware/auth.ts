import jwt from "jsonwebtoken";
import type { Request, RequestHandler } from "express";
import { db } from "../config/db.js";
import { env } from "../config/env.js";
import { User } from "../entities/index.js";

async function userFromToken(req: Request) {
  const h = req.headers.authorization || "";
  if (!h.startsWith("Bearer ")) return null;
  try {
    const payload = jwt.verify(h.slice(7), env.jwtSecret) as { id: number };
    return await db.getRepository(User).findOne({
      where: { id: payload.id },
      select: { id: true, name: true, email: true, role: true, astrologerStatus: true, isVerified: true, mobileNumber: true, profilePhoto: true },
    });
  } catch {
    return null;
  }
}

// Attaches req.user if a valid token is sent, otherwise continues anonymously
export const optionalAuth: RequestHandler = async (req, _res, next) => {
  req.user = await userFromToken(req);
  next();
};

// Blocks the request unless a valid token is sent
export const protect: RequestHandler = async (req, res, next) => {
  req.user = await userFromToken(req);
  if (req.user) next();
  else res.status(401).json({ message: "Please log in" });
};
