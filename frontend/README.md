# Jyotish Sansar – frontend (React + TypeScript + Vite)

Run:
1. `npm install`
2. `npm run dev`  → http://localhost:5173
(The backend must also be running on http://localhost:5000. Requests to /api are forwarded to it.)

Folders (inside src):
- pages/       one file per page (Home, Kundali, Patro, Premium, Cart, Books, Dashboard) + pages/account
- components/  layout (Navbar, Footer), common, modals (pop-ups), home, kundali, premium
- context/     login, language/currency, cart, premium, pop-ups
- api/         every call to the backend
- data/        text and lists (zodiac, patro events, premium plans)
- utils/       Nepali calendar and panchanga maths
- assets/styles/  one CSS file per page
