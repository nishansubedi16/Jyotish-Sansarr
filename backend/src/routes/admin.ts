
import { Router } from "express";

import {
  createAstrologer,
  overview,
  listUsers,
  listAppointments,
  updateAppointment,
} from "../controllers/adminController.js";

import { profile, updateProfile } from "../controllers/authController.js";

import { protect } from "../middleware/auth.js";
import { requireRole } from "../middleware/roles.js";

import {
  listAstrologerApplications,
  reviewAstrologerApplication,
  getAstrologerApplication,
} from "../controllers/adminAstrologerController.js";

const r = Router();

r.use(protect, requireRole("admin"));

// Admin profile
r.get("/profile", profile);
r.patch("/profile", updateProfile);

// Dashboard overview
r.get("/overview", overview);

// Manage users
r.get("/users", listUsers);

// Manage appointments
r.get("/appointments", listAppointments);
r.patch("/appointments/:id", updateAppointment);

// Manage astrologers
r.get("/astrologers", listAstrologerApplications);
r.post("/astrologers", createAstrologer);
r.get("/astrologers/:id", getAstrologerApplication);
r.patch("/astrologers/:id/approval", reviewAstrologerApplication);

export default r;
