import { defineConfig } from "vite";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

export default defineConfig({
  plugins: [
    runtimeErrorOverlay(),
  ],
  root: ".",
  server: {
    host: "0.0.0.0",
    port: 5000,
    allowedHosts: true,
  },
});
