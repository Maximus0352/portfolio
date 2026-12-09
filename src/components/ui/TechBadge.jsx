import { techMeta } from "../../utils";
import BrandIcon, { hasIcon } from "./BrandIcon";

/** Logo de la technologie ; à défaut, pastille colorée avec ses initiales. */
export default function TechBadge({ name, square = false }) {
  if (hasIcon(name)) return <BrandIcon name={name} shape={square ? "square" : "round"} />;
  const { letter, color } = techMeta(name);
  return (
    <span className={`badge${square ? " badge--square" : ""}`} style={{ "--badge": color }} aria-hidden="true">
      {letter}
    </span>
  );
}
