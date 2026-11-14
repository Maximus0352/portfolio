import { asset } from "../../utils";

/**
 * Capture d'écran d'un projet, dans un cadre de fenêtre de navigateur.
 * Sans image (`src` vide), affiche un emplacement discret à remplacer.
 */
export default function ProjectShot({ src, alt, label = "Capture d'écran à ajouter" }) {
  return (
    <figure className="shot">
      <div className="shot__bar" aria-hidden="true">
        <i /><i /><i />
      </div>
      {src ? (
        <img className="shot__img" src={asset(src)} alt={alt} loading="lazy" />
      ) : (
        <div className="shot__empty" role="img" aria-label={label}>
          <code>{"</>"}</code>
          <span>{label}</span>
        </div>
      )}
    </figure>
  );
}
