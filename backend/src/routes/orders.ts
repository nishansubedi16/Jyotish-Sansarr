import { Router } from "express";
import { create, mine } from "../controllers/orderController.js";
import { protect } from "../middleware/auth.js";

const r = Router();
r.post("/", protect, create);
r.get("/mine", protect, mine);
export default r;
