import { Router } from "express";
import { list, getOne } from "../controllers/bookController.js";

const r = Router();
r.get("/", list);
r.get("/:id", getOne);
export default r;
