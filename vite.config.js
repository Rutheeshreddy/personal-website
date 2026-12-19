import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { buildBlog } from "./scripts/build-blog.mjs";

export default defineConfig({
  // Relative paths keep the site working on both the project Pages URL and a custom domain.
  base: "./",
  plugins: [
    tailwindcss(),
    {
      name: "generate-blog",
      closeBundle: async () => {
        await buildBlog();
      },
    },
  ],
});
