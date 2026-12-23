import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE is "/" for local dev and for the artlog.io custom domain.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
