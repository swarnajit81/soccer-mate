import { defineConfig, type PluginOption } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const plugins: PluginOption[] = [react(), tailwindcss()];

export default defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path.resolve(dirname, "src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        advancedChunks: {
          groups: [
            {
              name: "vendor-react",
              test: /node_modules\/(react|react-dom|scheduler)(\/|$)/,
            },
            {
              name: "vendor-redux",
              test: /node_modules\/(@reduxjs\/toolkit|react-redux|redux|reselect|immer)(\/|$)/,
            },
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
