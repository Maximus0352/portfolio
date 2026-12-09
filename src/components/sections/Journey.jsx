import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { journey } from "../../data/journey";

export default function Journey() {
  return (
    <section className="container section" id="parcours">
      <SectionHeading
        label="Parcours"
        title="Mon parcours."
        intro="Un parcours en construction, nourri par les cours, la pratique et l'envie de comprendre."
      />
      <ol className="timeline">
        {journey.map((step, i) => (
          <Reveal as="li" className="timeline__item" key={step.title} delay={i * 60}>
            <span className="timeline__date">{step.current ? "Aujourd'hui" : step.date}</span>
            <div className="timeline__body">
              <h3>{step.title}</h3>
              <p className="timeline__place">{step.place}</p>
              <p className="timeline__text">{step.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
