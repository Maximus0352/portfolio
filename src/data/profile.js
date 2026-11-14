// Informations personnelles : modifie ici, tout le site se met à jour.
export const profile = {
  firstName: "Maximin Ferdino",
  lastName: "RAZAFINIRINA",
  title: "Développeur Full Stack junior",
  eyebrow: "Étudiant en L3 · Développeur Full Stack",

  headline: "Je conçois et développe des applications web utiles.",
  headlineAccent: "applications web", // partie du titre mise en valeur par le dégradé
  intro:
    "Étudiant en Licence 3, passionné par le développement web, je construis des applications modernes en travaillant aussi bien sur l'interface utilisateur que sur la logique serveur et les bases de données.",

  // Information issue de ton CV (disponibilité de stage)
  internship: "Recherche un stage de 6 mois · disponible dès décembre 2026",

  photo: {
    src: "images/Photo.jpeg", // remplace le fichier dans /public/images pour changer la photo
    alt: "Portrait de Maximin Ferdino RAZAFINIRINA",
    // Cadrage dans la forme : "x% y%"
    position: "50% 22%",
  },

  heroTech: ["React", "Node.js", "Java", "Spring Boot", "MySQL", "Docker"],

  about: {
    lead: "Comprendre comment les choses fonctionnent, puis apprendre à les construire.",
    paragraphs: [
      "Actuellement en Licence 3, parcours Génie Logiciel, je m'intéresse au développement web dans son ensemble : de l'interface que l'on utilise aux données qui la font vivre. J'aime comprendre les liens entre ces différentes parties.",
      "Les projets concrets sont pour moi une façon d'apprendre : partir d'un besoin, essayer une solution et l'améliorer pas à pas. Mon objectif est de devenir développeur Full Stack, en continuant à progresser avec curiosité et rigueur.",
    ],
    facts: [
      { label: "Formation", value: "Licence 3 · Génie logiciel" },
      { label: "Domaine", value: "Développement web Full Stack" },
      { label: "Objectif", value: "Stage et expérience professionnelle" },
      { label: "Centres d'intérêt", value: "Architecture logicielle, UI/UX, bases de données" },
    ],
  },

  contact: {
    intro:
      "Je suis ouvert aux échanges, aux projets collaboratifs et aux opportunités de stage en développement web.",
    email: "maximinferdino@gmail.com",
    github: { label: "github.com/Maximus0352", url: "https://github.com/Maximus0352" },
    linkedin: {
      label: "linkedin.com/in/maximin-ferdino-razafinirina-114b58430",
      url: "https://www.linkedin.com/in/maximin-ferdino-razafinirina-114b58430",
    },
    cv: { label: "CV_Maximin.pdf", url: "docs/CV_Maximin.pdf" },
  },
};

export const navLinks = [
  { id: "accueil", label: "Accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "competences", label: "Compétences" },
  { id: "projets", label: "Projets" },
  { id: "parcours", label: "Parcours" },
  { id: "contact", label: "Contact" },
];
