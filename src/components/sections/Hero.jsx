import { ArrowDown, ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import Tag from "../ui/Tag";
import ProfilePhoto from "../ui/ProfilePhoto";
import { profile } from "../../data/profile";
import { useSectionNav } from "../../hooks/useSectionNav";

function Headline() {
  const { headline, headlineAccent } = profile;
  const i = headline.indexOf(headlineAccent);
  if (i === -1) return headline;
  return (
    <>
      {headline.slice(0, i)}
      <span className="gradient-text">{headlineAccent}</span>
      {headline.slice(i + headlineAccent.length)}
    </>
  );
}

export default function Hero() {
  const goTo = useSectionNav();
  return (
    <section className="container hero" id="accueil">
      <div className="hero__text">
        <p className="status">
          <span className="status__dot" aria-hidden="true" />
          {profile.internship}
        </p>

        <div className="hero__id">
          <p className="hero__name">
            {profile.firstName} {profile.lastName}
          </p>
          <p className="hero__role mono">{profile.title} · {profile.eyebrow.split(" · ")[0]}</p>
        </div>
        <h1>
          <Headline />
        </h1>
        <p className="hero__intro">{profile.intro}</p>

        <div className="hero__actions">
          <Button variant="primary" size="lg" icon={ArrowDown} href="#projets" onClick={(e) => { e.preventDefault(); goTo("projets"); }}>
            Découvrir mes projets
          </Button>
          <Button variant="secondary" size="lg" icon={ArrowUpRight} href="#contact" onClick={(e) => { e.preventDefault(); goTo("contact"); }}>
            Me contacter
          </Button>
        </div>

        <ul className="hero__tech" aria-label="Technologies principales">
          {profile.heroTech.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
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
