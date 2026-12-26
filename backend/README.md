# Shared backend changes required by AdminAstrologer

These are changes to the **existing** `Jyotish-Sansar/backend`. Do not create a second server or database.

## What this adds

- Adds the `astrologer` role and `isVerified` flag to the existing `users` table.
- Adds an optional `astrologerId` to existing appointments and expands appointment statuses to include `rejected` and `completed`.
- Adds role-protected `/api/admin/*` and `/api/astrologer/*` endpoints.
- Keeps `/api/auth/login` and `/api/auth/me` as the shared authentication endpoints.

## Apply safely

1. Back up your MySQL database first.
2. Copy the contents of this `src/` folder into the matching `src/` paths in your existing `backend/`, replacing the files with the same paths and adding the new files.
3. Do **not** replace your `.env`, package files, database, or existing frontend.
4. From the existing backend folder, run:

   ```bash
   npm run typecheck
   npm run db:push
   npm run dev
   ```

   `db:push` runs TypeORM schema synchronization. Back up first and review its output, especially if your database has hand-managed schema changes.

## Existing admin account

An existing user whose `role` is `admin` remains an administrator. The new `isVerified` flag is only required for astrologer access. If you do not yet have an admin account, create one using your existing secure database/admin provisioning process; public registration always creates a `user`, never an `admin`.

## API endpoints

- `GET /api/admin/overview`
- `GET /api/admin/users`
- `GET /api/admin/astrologers`
- `POST /api/admin/astrologers` — `{ name, email, password }`
- `PATCH /api/admin/astrologers/:id/verification` — `{ isVerified: boolean }`
- `GET /api/admin/appointments`
- `PATCH /api/admin/appointments/:id` — `{ status? , astrologerId? }`
- `GET /api/astrologer/overview`
- `GET /api/astrologer/appointments`
- `PATCH /api/astrologer/appointments/:id` — `{ status: "confirmed" | "rejected" | "completed" }`
- `GET /api/astrologer/clients`

Astrologers can only access their own assigned appointments. Admin assignment is limited to verified astrologers.

## Create the first administrator (if needed)

If your database does not already contain an administrator, copy `src/createAdmin.ts` into the existing backend's `src/` folder. From the backend folder, set the following environment variables in your terminal (do not commit them), then run `npx tsx src/createAdmin.ts`:

- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (at least 12 characters)

The script creates an admin account only; it will not promote an existing user account.
