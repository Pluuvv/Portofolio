import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Automatically use /Portofolio/ when building on GitHub Actions,
// and './' for local development (npm run dev / npm run build locally).
const base = process.env.GITHUB_PAGES === "true" ? "/Portofolio/" : "./";

export default defineConfig({
  plugins: [react()],
  base,
  // Expose the dev/preview server on the local network so phones and tablets
  // on the same Wi-Fi can open the portfolio.
  server: { host: true },
  preview: { host: true },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          framer: ["framer-motion"],
          icons: ["lucide-react"],
          observer: ["react-intersection-observer"],
        },
      },
    },
  },
});
