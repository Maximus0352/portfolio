import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import Tag from "../ui/Tag";
import { skillGroups, skillExtras } from "../../data/skills";

export default function Skills() {
  return (
    <section className="container section" id="competences">
      <SectionHeading
        index="02"
        label="Compétences"
        title="Mes compétences techniques"
        intro="Les technologies que j'utilise dans mes projets, classées par domaine."
      />

      <div className="skills">
        {skillGroups.map((g, i) => (
          <Reveal className="skills__group" key={g.title} delay={i * 60}>
            <h3>
              {g.title} <span className="skills__symbol mono" aria-hidden="true">{g.symbol}</span>
            </h3>
            <ul>
              {g.items.map((item) => (
                <li key={item}>
                  <Tag>{item}</Tag>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="skills__extras">
        {skillExtras.map((e) => (
          <div key={e.title}>
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
