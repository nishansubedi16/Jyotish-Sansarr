# Jyotish Sansar AdminAstrologer portal

This is the Admin and approved-Astrologer frontend. It uses the existing shared backend and database; it is not a separate backend.

1. Start the existing backend from `../backend` on port 5000.
2. Start this frontend with `npm install` then `npm run dev` (port 5174).
3. Admin signs in at `http://localhost:5174/login`. Only users with the admin role can open `/admin`.
4. Admin reviews applications under Admin → Astrologers.
5. Approved astrologers sign in at the same URL and are redirected to `/astrologer`. Pending/rejected applications cannot obtain a login token.

Astrologer registration is submitted from the main website footer → Astrologer registration. Run `npm run db:push` in the shared backend after backing up your database, then create the first Admin with `npx tsx src/createAdmin.ts` after setting ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters).
