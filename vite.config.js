import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/SerraSport/",
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        main: "index.html",
        legal: "legal.html",
      },
    },
  },
});