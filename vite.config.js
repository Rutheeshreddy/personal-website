import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative paths keep the site working on both the project Pages URL and a custom domain.
  base: "./",
  plugins: [tailwindcss()],
});
