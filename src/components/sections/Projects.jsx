import { Github } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import ProjectShot from "../ui/ProjectShot";
import Gallery from "../ui/Gallery";
import { projects } from "../../data/projects";

const toShot = (s) => (typeof s === "string" ? { src: s } : s);

function Project({ p, index }) {
  const shots = p.screenshots.map(toShot);
  const main = p.cover ?? shots[0]?.src ?? null;
  const num = String(index + 1).padStart(2, "0");

  return (
    <Reveal as="article" className="project" aria-labelledby={`projet-${p.slug}`}>
      <div className="project__top">
        <span className="project__index">Projet {num}</span>
        <span>Version web, ordinateur</span>
      </div>

      <div className="project__visual">
        <ProjectShot src={main} alt={`Capture principale du projet ${p.name}`} address={p.slug} />
        <Gallery items={shots} name={p.name} />
      </div>

      <div className="project__info">
        <h3 className="project__name" id={`projet-${p.slug}`}>{p.name}</h3>
        <span className="pill">{p.status ?? "Statut à confirmer"}</span>
        {p.context && <p className="project__context">{p.context}</p>}
        <p className="project__summary">
          {p.summary ?? "Description à venir : ce que fait ce projet et ce que j'y ai réalisé."}
        </p>

        {p.problem && (
          <div className="project__block">
            <h4 className="label">Objectif</h4>
            <p>{p.problem}</p>
          </div>
        )}

        {p.features.length > 0 && (
          <div className="project__block">
            <h4 className="label">Fonctionnalités</h4>
            <ul className="dash-list">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        )}

        {p.tech.length > 0 && (
          <div className="project__block">
            <h4 className="label">Technologies</h4>
            <ul className="tags">
              {p.tech.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="project__links">
          {p.github ? (
            <a className="link-arrow link-arrow--muted" href={p.github} target="_blank" rel="noopener noreferrer">
              <Github size={16} aria-hidden="true" /> Code sur GitHub
            </a>
          ) : (
            <span className="link-arrow link-arrow--muted" style={{ cursor: "default" }}>Lien GitHub à venir</span>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section className="container section" id="projets">
      <SectionHeading
        label="Projets"
        title="Mes projets, vus de l'intérieur."
        intro="Chaque projet présente sa version web sur ordinateur, puis sa propre galerie de captures d'écran."
      />
      <div className="projects">
        {projects.map((p, i) => (
          <Project p={p} index={i} key={p.slug} />
        ))}
      </div>
    </section>
  );
}
