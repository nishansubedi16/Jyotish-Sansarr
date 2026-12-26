# Backend setup on Windows

1. Open this `server` folder in a separate VS Code window.
2. In its terminal run `npm install`.
3. Copy `.env.example` to `.env` and fill in your own local database credentials and secrets. Do not share `.env`.
4. Ensure MySQL is running and the configured database exists.
5. Run `npm run dev`.
6. Check `http://localhost:5000/api/health` (use the port configured in `.env` if changed).

Frontend requests use `/api`; the frontend Vite proxy forwards them to `http://localhost:5000`.
