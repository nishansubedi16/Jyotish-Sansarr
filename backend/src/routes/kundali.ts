import { Router } from "express";
import { create, mine, remove } from "../controllers/kundaliController.js";
import { optionalAuth, protect } from "../middleware/auth.js";

const r = Router();
r.post("/", optionalAuth, create);
r.get("/mine", protect, mine);
r.delete("/:id", protect, remove);
export default r;
