import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The website runs on http://localhost:5173.
// Anything that starts with /api is sent to the backend on http://localhost:5000.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
