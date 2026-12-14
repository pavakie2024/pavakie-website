import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // in dev, /api goes to the local Node server (server/index.js), same paths as production
    proxy: { "/api": { target: "http://127.0.0.1:3001", changeOrigin: true } },
  },
});
