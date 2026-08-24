import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/boda-web/",
  publicDir: "data/public",
  plugins: [react()],
  server: {
    watch: {
      usePolling: true,
      interval: 300
    }
  }
});