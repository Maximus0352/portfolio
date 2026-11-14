import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { journey } from "../../data/journey";

export default function Journey() {
  return (
    <section className="container section" id="parcours">
      <div className="journey">
      <div className="journey__side">
        <SectionHeading
          index="04"
          label="Parcours"
          title="Mon parcours"
          intro="Un parcours en construction, nourri par les cours, la pratique et l'envie de comprendre."
        />
      </div>
      <ol className="timeline">
        {journey.map((step, i) => (
          <Reveal as="li" className={`timeline__item${step.current ? " is-current" : ""}`} key={step.title} delay={i * 60}>
            <span className="timeline__date mono">{step.date}</span>
            <h3>{step.title}</h3>
            <p className="timeline__place">{step.place}</p>
            <p>{step.text}</p>
          </Reveal>
        ))}
      </ol>
      </div>
    </section>
  );
}
