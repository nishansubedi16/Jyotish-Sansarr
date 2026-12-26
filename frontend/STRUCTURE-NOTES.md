# Frontend folder structure

This frontend was reorganized without intentionally changing application behavior.

- `src/pages`: route-level pages
- `src/components`: reusable UI components
- `src/services`: frontend API client and API service functions (HTTP communication with the backend)
- `src/store`: application React contexts/state
- `src/styles`: CSS stylesheets
- `src/types`: shared TypeScript types
- `src/data`, `src/hooks`, `src/utils`: existing application modules

The Vite development proxy is configured to forward `/api` requests to `http://localhost:5000`.
Run `npm install`, then `npm run dev` from this folder.
