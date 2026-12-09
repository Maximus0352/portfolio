import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { profile } from "../../data/profile";

export default function About() {
  const { about } = profile;
  return (
    <section className="container section" id="a-propos">
      <div className="about">
        <Reveal>
          <SectionHeading label="À propos" title="Un peu plus sur moi" />
          <p className="about__lead">{about.lead}</p>
          {about.paragraphs.map((p) => (
            <p className="about__text" key={p}>
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal as="ul" className="cards" delay={80}>
          {about.facts.map((f, i) => (
            <li className="info-card" key={f.label}>
              <span className="info-card__num" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{f.label}</h3>
                <p>{f.value}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
