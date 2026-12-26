Jyotish Sansar - Updated Frontend

This frontend includes:
- Footer Astrologer login link to the separate AdminAstrologer portal (default http://localhost:5174/login)
- Footer Astrologer registration link to /astrologer/register
- Astrologer registration page connected to POST /api/auth/astrologer/register

INSTALL / RUN
1. Copy this complete 'frontend' folder into your Jyotish-Sansar project, replacing the existing frontend folder only after making a backup.
2. Open PowerShell in the frontend folder.
3. Run: npm install
4. Run: npm run dev
5. Open: http://localhost:5173

IMPORTANT
- The backend must be running and reachable at http://localhost:5000 for API requests.
- The AdminAstrologer portal must be running at http://localhost:5174 for the footer Astrologer login link to open.
- If the portal uses a different URL, create/edit frontend/.env with:
  VITE_ADMIN_ASTROLOGER_URL=http://localhost:5174
- This archive contains the frontend only. It does not replace your backend or AdminAstrologer portal.
