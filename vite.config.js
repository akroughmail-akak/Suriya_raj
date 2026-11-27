import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(projectRoot, "index.html"),
        products: resolve(projectRoot, "products.html"),
        patents: resolve(projectRoot, "patents.html"),
        technicalInfrastructure: resolve(projectRoot, "technical-infrastructure.html"),
        teamResearchPeople: resolve(projectRoot, "team-research-people.html"),
        publications: resolve(projectRoot, "publications.html"),
      },
    },
  },
});
