import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import TechBadge from "../ui/TechBadge";
import { skillGroups, skillExtras } from "../../data/skills";

export default function Skills() {
  return (
    <section className="container section" id="competences">
      <SectionHeading
        split
        label="Compétences"
        title="Les outils que j'utilise."
        intro="Quatre familles d'outils, du navigateur jusqu'à la base de données."
      />

      <ul className="skills">
        {skillGroups.map((g, i) => (
          <Reveal as="li" className="skills__group" key={g.title} delay={i * 60}>
            <h3>
              <span className="skills__dot" style={{ "--dot": g.color }} aria-hidden="true" />
              {g.title}
            </h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>
                  <TechBadge name={item} square />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>

      <Reveal className="skills__extras">
        {skillExtras.map((e) => (
          <div className="extra" key={e.title}>
            <h3>{e.title}</h3>
            <ul>
              {e.items.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
