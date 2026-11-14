# Portfolio — Maximin Ferdino RAZAFINIRINA

Portfolio React (Vite), thèmes clair/sombre, fiches projet intégrées.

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
| Ma photo                      | remplacer `public/images/Photo.jpeg`      |
| Mon CV                        | remplacer `public/docs/CV_Maximin.pdf`    |
| Couleurs (clair/sombre)       | `src/styles/tokens.css`                   |
| Forme de la photo (mangue)    | variable `--mango` dans `tokens.css`      |
| Cadrage de la photo           | `photo.position` dans `profile.js`        |

## Projets
Pour ParkIn (et les autres), renseigne `status`, `summary`, `tech`, `github`… dans `projects.js`.
Un champ vide est masqué ou affiché comme « à venir ». Les captures vont dans
`public/images/projects/`.

## Déploiement
`npm run build` puis publier `dist/` (GitHub Pages, Netlify, Vercel…). Le routage utilise `#/`,
aucune configuration serveur n'est nécessaire.
