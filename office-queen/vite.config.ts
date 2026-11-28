import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // VITE_BASE lets the same build be served from a sub-path (e.g. a preview host).
  base: process.env.VITE_BASE ?? "/",
});
