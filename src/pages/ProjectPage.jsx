import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import Tag from "../components/ui/Tag";
import Button from "../components/ui/Button";
import ProjectShot from "../components/ui/ProjectShot";
import { projects } from "../data/projects";
import { useSectionNav } from "../hooks/useSectionNav";

function Block({ title, children }) {
  return (
    <section className="detail__block">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const goTo = useSectionNav();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return (
      <div className="container detail">
        <h1>Projet introuvable</h1>
        <p className="detail__lead">Ce projet n'existe pas ou a été renommé.</p>
        <Button variant="primary" icon={ArrowLeft} iconPosition="start" onClick={() => goTo("projets")}>
          Tous les projets
        </Button>
      </div>
    );
  }

  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const isEmpty = !p.summary && !p.problem && !p.features.length && !p.tech.length;

  return (
    <article className="container detail">
      <nav className="detail__crumbs mono" aria-label="Fil d'Ariane">
        <a
          href="#projets"
          onClick={(e) => {
            e.preventDefault();
            goTo("projets");
          }}
        >
          projets
        </a>{" "}
        / {p.slug}
      </nav>

      <p className="detail__meta mono">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className={`project__status${p.status ? "" : " project__status--todo"}`}>
          {p.status ?? "Statut à renseigner"}
        </span>
        {p.context && <span>{p.context}</span>}
      </p>

      <h1>{p.name}</h1>
      {p.summary && <p className="detail__lead">{p.summary}</p>}
      {isEmpty && <p className="detail__lead">Fiche en cours de rédaction : les détails de ce projet seront ajoutés prochainement.</p>}

      {p.github && (
        <p>
          <Button variant="secondary" icon={Github} iconPosition="start" href={p.github} external>
            Voir le code sur GitHub
          </Button>
        </p>
      )}

      {p.problem && (
        <Block title="Problématique">
          <p>{p.problem}</p>
        </Block>
      )}

      {p.features.length > 0 && (
        <Block title="Fonctionnalités principales">
          <ul className="detail__list">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Block>
      )}

      {p.architecture.length > 0 && (
        <Block title="Architecture technique">
          <ol className="flow">
            {p.architecture.map((a) => (
              <li key={a.layer}>
                <strong>{a.layer}</strong>
                <span className="mono">{a.tech}</span>
              </li>
            ))}
          </ol>
        </Block>
      )}

      {p.tech.length > 0 && (
        <Block title="Technologies utilisées">
          <ul className="project__tech">
            {p.tech.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        </Block>
      )}

      <Block title="Captures d'écran">
        <div className="detail__shots">
          {p.screenshots.length > 0 ? (
            p.screenshots.map((s, i) => <ProjectShot key={s.src ?? s} src={s.src ?? s} alt={s.alt ?? `${p.name}, capture ${i + 1}`} />)
          ) : (
            <ProjectShot src={null} alt="" />
          )}
        </div>
      </Block>

      <nav className="detail__pager" aria-label="Autres projets">
        <Link to={`/projets/${prev.slug}`} className="link-arrow">
          <ArrowLeft size={16} aria-hidden="true" /> {prev.name}
        </Link>
        <a
          href="#projets"
          className="link-arrow link-arrow--muted"
          onClick={(e) => {
            e.preventDefault();
            goTo("projets");
          }}
        >
          Tous les projets <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <Link to={`/projets/${next.slug}`} className="link-arrow">
          {next.name} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
