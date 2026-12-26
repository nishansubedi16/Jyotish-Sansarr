import { In } from "typeorm";
import { db } from "../config/db.js";
import { Book, Order } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";
import { serializeOrder } from "../utils/serialize.js";

interface CartItem { bookId: unknown; qty: unknown }

export const create = ah(async (req, res) => {
  const items: CartItem[] = Array.isArray(req.body?.items) ? req.body.items : [];
  const parsed = items.map((i) => ({ bookId: Number(i.bookId), qty: Math.floor(Number(i.qty)) }));
  if (!parsed.length || parsed.some((i) => !Number.isInteger(i.bookId) || i.bookId < 1 || !(i.qty >= 1)))
    return res.status(400).json({ message: "Cart is empty or invalid" });

  // Prices come from the database, never from the client
  const books = await db.getRepository(Book).find({ where: { id: In(parsed.map((i) => i.bookId)) } });
  const lines = parsed.map((i) => {
    const b = books.find((x) => x.id === i.bookId);
    return b ? { bookId: b.id, titleEn: b.titleEn, titleNe: b.titleNe, price: b.price, qty: i.qty } : null;
  });
  if (lines.some((l) => !l)) return res.status(400).json({ message: "A book in your cart no longer exists" });
  const valid = lines as NonNullable<(typeof lines)[number]>[];

  const total = valid.reduce((s, l) => s + l.price * l.qty, 0);
  const orders = db.getRepository(Order);
  // The order lines are saved together with the order (cascade)
  const order = await orders.save(orders.create({ userId: req.user!.id, total, items: valid }));
  return res.status(201).json(serializeOrder(order));
});

export const mine = ah(async (req, res) => {
  const orders = await db.getRepository(Order).find({
    where: { userId: req.user!.id },
    order: { createdAt: "DESC" },
    relations: { items: true },
  });
  res.json(orders.map(serializeOrder));
});
