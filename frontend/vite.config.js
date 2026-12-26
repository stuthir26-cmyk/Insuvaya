import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  // While coding, requests to /api go to Nimit's server on port 8000.
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
});
