export default function SectionHeading({ index, label, title, intro }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow__index">{index}</span> {label}
      </p>
      <h2>{title}</h2>
      {intro && <p className="section-heading__intro">{intro}</p>}
    </header>
  );
}
