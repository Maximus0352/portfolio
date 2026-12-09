import {
  siHtml5, siCss, siBootstrap, siJavascript, siReact, siExpo, siNodedotjs, siExpress, siPhp, siPython,
  siSpringboot, siThymeleaf, siApachemaven, siMysql, siPostgresql, siSqlite, siGit, siGithub, siDocker,
  siPostman, siUml, siGmail, siLaravel, siDjango,
} from "simple-icons";

/** Icônes de marque : logo officiel (Simple Icons) quand il existe, sinon dessin approchant. */
const si = (icon, color) => ({ path: icon.path, color: color ?? `#${icon.hex}` });

// Dessins maison pour les logos absents de Simple Icons (Java, VS Code)
const VSCODE =
  "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";

const LINKEDIN =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

function JavaCup() {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* vapeur */}
      <path d="M9 1.5c1.6 1.4-1.4 2.4.2 4M13.2 .8c1.8 1.6-1.6 2.8.2 4.7" stroke="#e76f00" strokeWidth="1.5" />
      {/* tasse + anse */}
      <path d="M4.5 9h11.6v3.6c0 2.7-2.1 4.7-4.8 4.7H9.3c-2.7 0-4.8-2-4.8-4.7z" fill="#5382a1" stroke="#5382a1" strokeWidth="1" />
      <path d="M16.1 10.2h1.5a2.2 2.2 0 0 1 0 4.4h-1.9" stroke="#5382a1" strokeWidth="1.5" />
      {/* soucoupe */}
      <path d="M3 20.3c2.4 1.4 12.6 1.4 15 0" stroke="#e76f00" strokeWidth="1.6" />
    </g>
  );
}

const ICONS = {
  html: si(siHtml5),
  css: si(siCss, "#1572b6"),
  bootstrap: si(siBootstrap),
  javascript: si(siJavascript),
  "react.js": si(siReact, "#149eca"),
  react: si(siReact, "#149eca"),
  "react native": si(siReact, "#149eca"),
  expo: si(siExpo),
  "node.js": si(siNodedotjs),
  express: si(siExpress, "#111111"),
  php: si(siPhp),
  python: si(siPython),
  "spring boot": si(siSpringboot),
  thymeleaf: si(siThymeleaf),
  maven: si(siApachemaven),
  mysql: si(siMysql),
  postgresql: si(siPostgresql),
  sqlite: si(siSqlite),
  git: si(siGit),
  github: si(siGithub),
  docker: si(siDocker),
  postman: si(siPostman),
  uml: si(siUml, "#e0a800"),
  gmail: si(siGmail),
  laravel: si(siLaravel),
  django: si(siDjango),
  "vs code": { path: VSCODE, color: "#007acc" },
  java: { node: <JavaCup /> },
  linkedin: { path: LINKEDIN, color: "#0a66c2" },
};

export const hasIcon = (name) => normalize(name) in ICONS;
const normalize = (name) => name.split("/")[0].replace(/\(.*\)/, "").trim().toLowerCase();

/**
 * Pastille blanche contenant le logo de la marque.
 * `shape` : "round" (accueil, contact) ou "square" (cartes de compétences).
 */
export default function BrandIcon({ name, shape = "round", size = "md", mono = false }) {
  const icon = ICONS[normalize(name)];
  if (!icon) return null;
  if (mono && icon.path) {
    // Logo seul, de la couleur du texte (contacts)
    return (
      <svg className="brand-mono" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={icon.path} fill="currentColor" />
      </svg>
    );
  }
  const Lucide = icon.lucide;
  return (
    <span className={`brand brand--${shape} brand--${size}`} aria-hidden="true">
      {Lucide ? (
        <Lucide size="100%" color={icon.color} strokeWidth={2.2} />
      ) : (
        <svg viewBox="0 0 24 24" focusable="false">
          {icon.node ?? <path d={icon.path} fill={icon.color} />}
        </svg>
      )}
    </span>
  );
}
