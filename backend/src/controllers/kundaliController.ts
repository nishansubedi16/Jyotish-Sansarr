import { db } from "../config/db.js";
import { Kundali } from "../entities/index.js";
import { calculateKundali } from "../services/kundaliService.js";
import { ah } from "../utils/asyncHandler.js";
import { serializeKundali } from "../utils/serialize.js";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const TIME = /^\d{2}:\d{2}$/;

export const create = ah(async (req, res) => {
  const { name, gender, dob, tob, place } = req.body ?? {};
  if (!name?.trim() || !["male", "female", "other"].includes(gender) || !DATE.test(dob || "") || !TIME.test(tob || "") || !place?.trim())
    return res.status(400).json({ message: "Name, gender, date, time and place of birth are required" });

  const result = calculateKundali({ dob, tob, place });
  // Saved to the account only when the client asks for it (the "Save your kundali" button)
  const kundalis = db.getRepository(Kundali);
  const saved = req.user && req.body.save === true
    ? await kundalis.save(kundalis.create({ userId: req.user.id, name, gender, dob, tob, place, result }))
    : null;
  return res.status(201).json({ result, saved: !!saved, id: saved ? String(saved.id) : undefined });
});

export const mine = ah(async (req, res) => {
  const list = await db.getRepository(Kundali).find({ where: { userId: req.user!.id }, order: { createdAt: "DESC" } });
  res.json(list.map(serializeKundali));
});

export const remove = ah(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid id" });
  const { affected } = await db.getRepository(Kundali).delete({ id, userId: req.user!.id });
  return affected ? res.json({ ok: true }) : res.status(404).json({ message: "Kundali not found" });
});
