import { DataSource, QueryFailedError } from "typeorm";
import { env } from "./env.js";
import { Appointment, Book, ContactMessage, Kundali, Order, OrderItem, Question, Subscription, User } from "../entities/index.js";

// The one database connection used by the whole app.
export const db = new DataSource({
  type: "mysql",
  url: env.databaseUrl,
  charset: "utf8mb4", // needed for Nepali text
  entities: [User, Book, Appointment, Kundali, Order, OrderItem, Question, Subscription, ContactMessage],
  synchronize: false, // tables are created by `npm run db:push` (src/sync.ts)
  logging: false,
});

export async function connectDB(): Promise<void> {
  await db.initialize();
  console.log("SQL database connected");
}

/** True when an insert failed because of a unique rule (same email, same appointment slot) */
export function isDuplicate(e: unknown): boolean {
  return e instanceof QueryFailedError && (e.driverError as { code?: string } | undefined)?.code === "ER_DUP_ENTRY";
}
