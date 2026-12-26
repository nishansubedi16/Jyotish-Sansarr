import app from "./app.js";
import { connectDB, db } from "./config/db.js";
import { env } from "./config/env.js";

connectDB()
  .then(() => app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}`)))
  .catch(async (e: Error) => {
    console.error("DB connection failed:", e.message);
    if (db.isInitialized) await db.destroy();
    process.exit(1);
  });
