import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" => le build fonctionne aussi bien à la racine d'un domaine
// que dans un sous-dossier (ex. GitHub Pages : /nom-du-depot/).
export default defineConfig({
  base: "./",
  plugins: [react()],
});
