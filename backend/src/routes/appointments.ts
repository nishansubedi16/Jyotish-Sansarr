import {Router} from "express";
import {slots,create,mine} from "../controllers/appointmentController.js";
import {protect} from "../middleware/auth.js";
const r=Router();r.get("/slots",slots);r.post("/",protect,create);r.get("/mine",protect,mine);export default r;
