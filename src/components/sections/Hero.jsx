import { ArrowDown, ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import TechBadge from "../ui/TechBadge";
import ProfilePhoto from "../ui/ProfilePhoto";
import { profile } from "../../data/profile";
import { useSectionNav } from "../../hooks/useSectionNav";

const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/** « … · disponible dès le 21 décembre 2026 », puis « … · disponible dès maintenant » une fois la date atteinte. */
function availabilityText() {
  const { label, from } = profile.availability;
  const [y, m, d] = from.split("-").map(Number);
  const start = new Date(y, m - 1, d);
  const now = new Date();
  const reached = new Date(now.getFullYear(), now.getMonth(), now.getDate()) >= start;
  const when = reached ? "maintenant" : `le ${d === 1 ? "1er" : d} ${MOIS[m - 1]} ${y}`;
  return `${label} · disponible dès ${when}`;
}

export default function Hero() {
  const goTo = useSectionNav();
  return (
    <section className="container hero" id="accueil">
      <div className="hero__text">
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          {availabilityText()}
        </p>

        <p className="hero__hello">Bonjour, je suis</p>
        <h1>
          <span className="hero__lastname">{profile.lastName}</span>
          <span>{profile.firstName}</span>
        </h1>
        <p className="hero__role">{profile.title}</p>

        <p className="hero__lead">{profile.headline}</p>
        <p className="hero__intro">{profile.intro}</p>

        <div className="hero__actions">
          <Button variant="primary" size="lg" href="#projets" onClick={(e) => { e.preventDefault(); goTo("projets"); }}>
            Découvrir mes projets
          </Button>
          <Button variant="secondary" size="lg" href="#contact" onClick={(e) => { e.preventDefault(); goTo("contact"); }}>
            Me contacter
          </Button>
        </div>

        <p className="hero__tech-label" id="tech-label">Technologies principales</p>
        <ul className="hero__tech" aria-labelledby="tech-label">
          {profile.heroTech.map((t) => (
            <li className="chip" key={t}>
              <TechBadge name={t} />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__visual">
        <ProfilePhoto />
      </div>
    </section>
  );
}
