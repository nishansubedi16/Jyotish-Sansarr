# Jyotish Sansar – December 10 update

## Functional changes
- Astrologer profile photographs now accept JPG/JPEG and PNG only, with a 2 MB source-file limit.
- Selected photos are centre-cropped in the browser and stored as a consistent 420 × 540 JPEG portrait (7:9 ratio).
- Applied the same photo rules to astrologer self-service profile editing, admin-created astrologer profiles, and public astrologer applications.
- Consultation cards use a fixed portrait frame so source-image dimensions do not change card layout.
- My Orders sorts the full logged-in user's order history newest first and displays the total number of returned orders.
- Logged-in dashboard now displays recent orders and a combined recent-activity feed from actual order and consultation records.

## Cleanup
- Removed zero-byte `.gitkeep` placeholders and empty folders.
- Removed unused legacy `frontend/src/context` copies (the application uses `frontend/src/store`).
- Removed unused `frontend/src/assets/styles` mirror (the active stylesheet entry point is `frontend/src/styles/index.css`).
- Removed unused `BooksForYou` component.
- Removed stylesheet files in `frontend/src/styles` that were not imported by `index.css`.
- Preserved source files that are referenced by the app, backend, or AdminAstrologer portal.

## Validation
- Frontend TypeScript check: passed.
- Backend TypeScript check: passed.
- AdminAstrologer TypeScript check: passed.
- Vite production build could not be run in this Linux packaging environment because the uploaded Windows `node_modules` archive does not contain Rollup's Linux optional native package. Run `npm install` in each folder on the target computer, then `npm run build`.

## Local setup
- Keep your existing `backend/.env` file when replacing the project; it is intentionally not included in this ZIP.
- Do not replace or reset your MySQL database. The app reads the existing database through `backend/.env`.
