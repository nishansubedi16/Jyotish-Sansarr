import { Router } from "express";
import { cancel, me, subscribe } from "../controllers/premiumController.js";
import { protect } from "../middleware/auth.js";

const r = Router();
r.get("/me", protect, me);
r.post("/subscribe", protect, subscribe);
r.post("/cancel", protect, cancel);
export default r;
