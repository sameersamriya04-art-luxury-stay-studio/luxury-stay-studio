import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds into <repo>/surprise so GitHub Pages serves the demo at /luxury-stay-studio/surprise/
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    outDir: "../../surprise",
    emptyOutDir: true,
    assetsDir: "assets",
    target: "es2019",
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/three") || id.includes("@react-three")) return "three";
          if (id.includes("node_modules/gsap") || id.includes("node_modules/lenis")) return "scroll";
          if (id.includes("framer-motion")) return "motion";
        },
      },
    },
  },
});
