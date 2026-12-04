import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The built site goes to docs/, which GitHub Pages serves.
// base "./" lets it work from any address, including a project URL.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "docs", emptyOutDir: true },
});
