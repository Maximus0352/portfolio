# Portfolio — Maximin Ferdino RAZAFINIRINA

Portfolio React (Vite), thèmes clair/sombre.

## Lancer
```bash
npm install
npm run dev       # développement : http://localhost:5173
npm run build     # génère le dossier dist/ à déployer
npm run preview   # prévisualise le build
```

## Où modifier quoi
| Je veux changer…              | Fichier                                   |
|-------------------------------|-------------------------------------------|
| Textes, e-mail, liens, stage  | `src/data/profile.js`                     |
| Compétences                   | `src/data/skills.js`                      |
| Parcours                      | `src/data/journey.js`                     |
| Projets (statut, GitHub, captures) | `src/data/projects.js`               |
| Ville / pays (carte sur la photo)  | `location` dans `src/data/profile.js`     |
| Ma photo                      | remplacer `public/images/Photo.jpeg`      |
| Mon CV                        | remplacer `public/docs/CV_Maximin.pdf`    |
| Couleurs (clair/sombre)       | `src/styles/tokens.css`                   |
| Cadrage de la photo           | `photo.position` dans `profile.js`        |

## Projets
Chaque projet affiche une capture principale (version ordinateur, format 16:9) puis sa galerie.
Dépose tes images dans `public/images/projects/`, puis dans `projects.js` :
```js
cover: "images/projects/lawlink-1.png",                       // capture principale
screenshots: ["images/projects/lawlink-2.png", "images/projects/lawlink-3.png"], // galerie
github: "https://github.com/…",
```
Sans image, des emplacements « Capture à venir » sont affichés. Un champ vide (objectif,
fonctionnalités, technologies…) est simplement masqué.

## Déploiement
`npm run build` puis publier `dist/` (GitHub Pages, Netlify, Vercel…). Le routage utilise `#/`,
aucune configuration serveur n'est nécessaire.
