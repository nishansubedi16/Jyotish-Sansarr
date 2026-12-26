import { In, MoreThan } from "typeorm";
import { db } from "../config/db.js";
import { Subscription } from "../entities/index.js";
import type { SubscriptionStatus } from "../entities/index.js";
import { ah } from "../utils/asyncHandler.js";
import { serializeSubscription } from "../utils/serialize.js";

// Prices and lengths live here, never in the request, so nobody can pay less by editing the page.
const PLANS = {
  monthly: { price: 299, days: 30 },
  yearly: { price: 2499, days: 365 },
} as const;
type PlanId = keyof typeof PLANS;

const isPlan = (v: unknown): v is PlanId => typeof v === "string" && Object.prototype.hasOwnProperty.call(PLANS, v);
const OPEN: SubscriptionStatus[] = ["active", "cancelled"];

// The newest subscription that has not ended yet (active, or cancelled but still paid for)
const current = (userId: number) =>
  db.getRepository(Subscription).findOne({
    where: { userId, status: In(OPEN), endsAt: MoreThan(new Date()) },
    order: { endsAt: "DESC" },
  });

export const me = ah(async (req, res) => {
  const sub = await current(req.user!.id);
  res.json({ subscription: sub ? serializeSubscription(sub) : null });
});

export const subscribe = ah(async (req, res) => {
  const plan: unknown = req.body?.plan;
  if (!isPlan(plan)) return res.status(400).json({ message: "Choose the monthly or yearly plan" });

  const { price, days } = PLANS[plan];
  const userId = req.user!.id;
  const sub = await db.transaction(async (m) => {
    // A new plan replaces the old one
    await m.update(Subscription, { userId, status: In(OPEN) }, { status: "expired" });
    return m.save(m.create(Subscription, { userId, plan, price, endsAt: new Date(Date.now() + days * 864e5) }));
  });
  res.status(201).json({ subscription: serializeSubscription(sub) });
});

export const cancel = ah(async (req, res) => {
  const sub = await current(req.user!.id);
  if (!sub || sub.status !== "active") return res.status(400).json({ message: "You have no active Premium plan to cancel" });
  sub.status = "cancelled";
  res.json({ subscription: serializeSubscription(await db.getRepository(Subscription).save(sub)) });
});
