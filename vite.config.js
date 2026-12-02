import { defineConfig } from "vite";

export default defineConfig({
  base: "/SerraSport/",
  build: {
    rolldownOptions: {
      input: {
        main: "index.html",
        legal: "legal.html",
      },
    },
  },
});
