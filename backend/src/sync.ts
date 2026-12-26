import { db } from "./config/db.js";

// `npm run db:push`: creates or updates the tables to match the files in src/entities
await db.initialize();
await db.synchronize();
console.log("Tables are in sync with src/entities");
await db.destroy();
