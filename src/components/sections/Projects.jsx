import { Link } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import ProjectShot from "../ui/ProjectShot";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section className="container section" id="projets">
      <SectionHeading
        index="03"
        label="Projets"
        title="Quelques projets que j'ai réalisés"
        intro="Académiques ou personnels, chacun m'a permis de mettre en pratique ce que j'apprends."
      />

      <div className="projects">
        {projects.map((p, i) => (
          <Reveal as="article" className="project" key={p.slug} delay={(i % 2) * 80}>
            <Link to={`/projets/${p.slug}`} className="project__shot-link" aria-label={`Voir le projet ${p.name}`} tabIndex={-1}>
              <ProjectShot src={p.cover} alt={`Aperçu du projet ${p.name}`} />
            </Link>

            <div className="project__meta mono">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <span className={`project__status${p.status ? "" : " project__status--todo"}`}>
                {p.status ?? "Statut à renseigner"}
              </span>
            </div>

            <h3 className="project__name">{p.name}</h3>
            <p className="project__summary">
              {p.summary ?? "Description à venir : ce que fait ce projet et ce que j'y ai réalisé."}
            </p>

            {p.features.length > 0 && (
              <ul className="project__features">
                {p.features.slice(0, 4).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}

            {p.tech.length > 0 && (
              <ul className="project__tech" aria-label="Technologies utilisées">
                {p.tech.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            )}

            <div className="project__footer">
              <Link to={`/projets/${p.slug}`} className="link-arrow">
                Voir le projet <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              {p.github && (
                <a className="link-arrow link-arrow--muted" href={p.github} target="_blank" rel="noopener noreferrer">
                  <Github size={16} aria-hidden="true" /> Code
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
