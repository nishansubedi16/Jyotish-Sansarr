import type { RequestHandler } from "express";
import type { Role } from "../entities/User.js";
export function requireRole(...roles: Role[]): RequestHandler {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "Please log in" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: "You do not have permission to access this resource" });
    if (req.user.role === "astrologer" && req.user.astrologerStatus !== "approved") return res.status(403).json({ message: "Your astrologer application is awaiting Admin approval" });
    next();
  };
}
