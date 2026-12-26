import { db } from "../config/db.js";
import { Book } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";
import { serializeBook } from "../utils/serialize.js";

export const list = ah(async (_req, res) => {
  const books = await db.getRepository(Book).find({ order: { createdAt: "DESC" } });
  res.json(books.map(serializeBook));
});

export const getOne = ah(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid id" });
  const book = await db.getRepository(Book).findOneBy({ id });
  return book ? res.json(serializeBook(book)) : res.status(404).json({ message: "Book not found" });
});
