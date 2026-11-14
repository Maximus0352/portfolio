import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { profile } from "../../data/profile";

export default function About() {
  const { about } = profile;
  return (
    <section className="container section" id="a-propos">
      <SectionHeading index="01" label="À propos" title="Un peu plus sur moi" />
      <div className="about">
        <Reveal>
          <p className="about__lead">{about.lead}</p>
          {about.paragraphs.map((p) => (
            <p className="about__text" key={p}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal as="dl" className="facts" delay={80}>
          {about.facts.map((f) => (
            <div className="facts__row" key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
