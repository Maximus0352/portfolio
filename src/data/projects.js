// Projets. Pour ajouter tes captures d'écran :
//   1. dépose les images dans  public/images/projects/
//   2. `cover`       = capture principale (version ordinateur, format 16:9)
//      `screenshots` = galerie du projet (autant d'images que tu veux)
//      ex. cover: "images/projects/lawlink-1.png",
//          screenshots: ["images/projects/lawlink-2.png", "images/projects/lawlink-3.png"]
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
      "Client : Recherche d'avocats par spécialité et localisation",
      "Client : Envoi de demande de consultation",
      "Client : Prise de rendez-vous",
      "Avocat : Gestion des demandes",
      "Avocat : Gestion des disponibilités",
      "Avocat : Soumission de documents",
      "Admin : Vérification des avocats avant validation du profil"
    ],
    architecture: [
      { layer: "Interface", tech: "React" },
      { layer: "API REST sécurisée", tech: "Node.js · Express" },
      { layer: "Base de données", tech: "MySQL" },
    ],
    tech: ["React", "Node.js", "Express", "MySQL"],
    cover: "images/projects/LawLink/1.png",
    screenshots: [
      "images/projects/LawLink/2.png",
      "images/projects/LawLink/3.png",
      "images/projects/LawLink/4.png",
      "images/projects/LawLink/5.png",
      "images/projects/LawLink/6.png",
      "images/projects/LawLink/7.png",
      "images/projects/LawLink/8.png",
      "images/projects/LawLink/9.png",
      "images/projects/LawLink/10.png",
      "images/projects/LawLink/11.png"
    ],
    github: "https://github.com/Maximus0352/lawlink-mada",
  },
  {
    slug: "parkin",
    name: "ParkIn",
    status: "Projet tuteuré",
    context: "Projet de Licence 3",
    summary: "Application de gestion de parking développée avec Spring Boot, Thymeleaf et MySQL.",
    problem: "Gérer les entrées et sorties des véhicules dans un parking, ainsi que les places, les abonnements, les réservations et l'occupation du parking.",
    features: [
      "Gestion des utilisateurs",
      "Gestion des places",
      "Gestion des réservations",
      "Gestion des abonnements",
      "Enregistrement des entrées et sorties des véhicules",
      "Attribution automatique des places",
      "Calcul automatique des tarifs d'occupation",
      "Gestion des dépassements du temps de fin d'occupation prévue avec frais de retard"
    ],
    architecture: [
      { layer: "Application Spring Boot", tech: "Java · Thymeleaf" },
      { layer: "Base de données", tech: "MySQL" },
    ],
    tech: ["Spring Boot", "Thymeleaf", "MySQL"],
    cover: "images/projects/Parkin/9.png",
    screenshots: [
      "images/projects/Parkin/1.png",
      "images/projects/Parkin/2.png",
      "images/projects/Parkin/3.png",
      "images/projects/Parkin/4.png",
      "images/projects/Parkin/5.png",
      "images/projects/Parkin/6.png",
      "images/projects/Parkin/7.png",
      "images/projects/Parkin/8.png"
    ],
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
    features: [
      "Tableau de bord", 
      "Gestion des équipes", 
      "Gestion des tournois", 
      "Génération automatique des matchs",
      "Gestion des résultats et du classement"
    ],
    architecture: [
      { layer: "Application Spring Boot", tech: "Java · Maven" },
      { layer: "Base de données", tech: "MySQL" },
    ],
    tech: ["Java", "Spring Boot", "Maven", "MySQL"],
    cover: "images/projects/Tournasport/6.png",
    screenshots: [
      "images/projects/Tournasport/1.png",,
      "images/projects/Tournasport/2.png",
      "images/projects/Tournasport/3.png",
      "images/projects/Tournasport/4.png",
      "images/projects/Tournasport/5.png",
      "images/projects/Tournasport/7.png"
    ],
    github: null,
  },
];
