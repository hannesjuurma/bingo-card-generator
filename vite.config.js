import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/bingo-card-generator/", // The folder the site lives in on GitHub Pages
  plugins: [react()],
  server: {
    open: true, // Open the browser on npm start
    host: true, // Listen on the local network so other devices can connect
  },
});
