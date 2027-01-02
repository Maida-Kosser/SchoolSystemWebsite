import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const path = id.replaceAll("\\", "/");
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(path)) return "react-vendor";
          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(path)) return "motion-vendor";
          const dependency = path.split("/node_modules/").pop();
          if (dependency.startsWith("@heroui/")) return "heroui-vendor";
          if (dependency.startsWith("@react-aria/") || dependency.startsWith("@react-stately/")) return "accessibility-vendor";
        },
      },
    },
  },
});
