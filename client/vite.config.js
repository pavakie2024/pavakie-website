import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const projectId = env.VITE_FIREBASE_PROJECT_ID || "demo-pavakie";
  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        // In dev, /api goes to the Functions emulator (same path as Hosting in prod)
        "/api": {
          target: `http://127.0.0.1:5001/${projectId}/us-central1/api`,
          changeOrigin: true,
        },
      },
    },
  };
});
