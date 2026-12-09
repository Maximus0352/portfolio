export default function SectionHeading({ label, title, intro, split = false }) {
  return (
    <header className={`section-heading${split ? " section-heading--split" : ""}`}>
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </header>
  );
}
