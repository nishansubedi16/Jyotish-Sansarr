# Server setup (TypeScript + TypeORM + MySQL)

1. Start MySQL and create an empty database named `jyotish_sansar`
   (collation `utf8mb4_unicode_ci`, needed for Nepali text).
2. `npm install`
3. `copy .env.example .env` and check DATABASE_URL and JWT_SECRET.
4. `npm run db:push`   creates the tables from the files in src/entities
5. `npm run seed`      adds sample books
6. `npm run dev`       API on http://localhost:5000

Tables (one file each in src/entities): users, books, appointments, kundalis, orders, order_items, subscriptions.
To change a table, edit its entity file and run `npm run db:push` again.

Production: `npm run build` then `npm start`.


## Astrologer applications and Admin approval

Astrologers apply through the main website footer. Applications are saved with role `astrologer` and status `pending`; they receive no login token until Admin approves them. Admin review is available in the AdminAstrologer portal.

After pulling these code changes, back up the database and run `npm run db:push` from this backend folder to add the new user columns. Create the first administrator once with PowerShell environment variables `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (12+ characters), then run `npx tsx src/createAdmin.ts`.
