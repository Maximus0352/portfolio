/** Chemin d'un fichier du dossier /public, valable à la racine comme dans un sous-dossier. */
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

/** Initiales et couleur de la pastille d'une technologie (purement décoratif). */
const TECH = {
  html: ["H", "#e44d26"],
  css: ["C", "#2563eb"],
  bootstrap: ["B", "#7952b3"],
  javascript: ["JS", "#b8901a"],
  "react.js": ["R", "#0e8fb0"],
  react: ["R", "#0e8fb0"],
  "react native": ["RN", "#0e8fb0"],
  expo: ["E", "#4630eb"],
  "node.js": ["N", "#3c873a"],
  express: ["E", "#4b4b55"],
  php: ["P", "#777bb3"],
  python: ["P", "#3776ab"],
  java: ["J", "#e76f00"],
  "spring boot": ["S", "#5fa83e"],
  thymeleaf: ["T", "#2b7a3d"],
  maven: ["M", "#c71a36"],
  mysql: ["M", "#00758f"],
  postgresql: ["P", "#336791"],
  sqlite: ["S", "#0f80cc"],
  git: ["G", "#f05032"],
  github: ["GH", "#24292f"],
  docker: ["D", "#2496ed"],
  postman: ["P", "#ff6c37"],
  "vs code": ["VS", "#007acc"],
  uml: ["U", "#8565d6"],
};

export function techMeta(name) {
  const key = name.split("/")[0].replace(/\(.*\)/, "").trim().toLowerCase();
  const [letter, color] = TECH[key] ?? [name.trim().charAt(0).toUpperCase(), "#8565d6"];
  return { letter, color };
}
