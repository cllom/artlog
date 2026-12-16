import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE is set by the deploy workflow to the repository path (for example "/artlog/"),
// because GitHub Pages serves the site from a subfolder. Locally the site lives at "/".
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  server: { port: 5173, strictPort: true },
});
