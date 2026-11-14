// Projets. Pour ajouter ta propre capture d'écran :
//   1. dépose l'image dans  public/images/projects/
//   2. renseigne son nom dans `cover` (aperçu) et `screenshots` (fiche détaillée)
//      ex. cover: "images/projects/lawlink-1.png"
// Pour ajouter le dépôt GitHub : renseigne `github` avec l'URL complète.
// Tout champ laissé à null / [] est simplement masqué ou affiché comme "à venir".
export const projects = [
  {
    slug: "lawlink-mada",
    name: "LawLink Mada",
    status: "Projet académique",
    context: "Projet de Licence 2 · réalisé en 3 mois",
    summary:
      "Plateforme de mise en relation entre clients et avocats : API REST sécurisée en Node.js / Express, base de données MySQL et interface dynamique en React.",
    problem: "Mettre en relation des clients et des avocats au sein d'une même plateforme.",
    features: [
      "API REST sécurisée",
      "Gestion des utilisateurs dans une base de données MySQL",
      "Interface frontend dynamique",
    ],
    architecture: [
      { layer: "Interface", tech: "React" },
      { layer: "API REST sécurisée", tech: "Node.js · Express" },
      { layer: "Base de données", tech: "MySQL" },
    ],
    tech: ["React", "Node.js", "Express", "MySQL"],
    cover: null,
    screenshots: [],
    github: null,
  },
  {
    slug: "tantsaha-connect",
    name: "Tantsaha Connect",
    status: "En développement",
    context: null,
    summary:
      "Application destinée à accompagner les agriculteurs dans le suivi de leurs cultures, avec des informations météorologiques et des conseils agricoles.",
    problem:
      "Les agriculteurs ont besoin de suivre leurs cultures et d'accéder aux informations météorologiques et aux conseils agricoles au même endroit.",
    features: ["Suivi des cultures", "Informations météorologiques", "Conseils agricoles"],
    architecture: [
      { layer: "Application", tech: "React Native · Expo" },
      { layer: "Serveur", tech: "Node.js" },
      { layer: "Base de données", tech: "MySQL" },
    ],
    tech: ["React Native", "Expo", "Node.js", "MySQL"],
    cover: null,
    screenshots: [],
    github: null,
  },
  {
    slug: "parkin",
    name: "ParkIn",
    status: null, // à renseigner
    context: null,
    summary: null, // à renseigner : ce que fait le projet
    problem: null,
    features: [],
    architecture: [],
    tech: [],
    cover: null,
    screenshots: [],
    github: null,
  },
  {
    slug: "gestion-tournois",
    name: "Gestion de tournois sportifs",
    status: "En développement",
    context: "Projet personnel",
    summary:
      "Application de gestion de tournois sportifs développée en Java et Spring Boot : équipes, tournois, matchs et tableau de bord.",
    problem: "Organiser les équipes, les tournois et les matchs au sein d'une même application.",
    features: ["Tableau de bord", "Gestion des équipes", "Gestion des tournois", "Gestion des matchs"],
    architecture: [
      { layer: "Application Spring Boot", tech: "Java · Maven" },
      { layer: "Base de données", tech: "MySQL" },
    ],
    tech: ["Java", "Spring Boot", "Maven", "MySQL"],
    cover: null,
    screenshots: [],
    github: null,
  },
];
