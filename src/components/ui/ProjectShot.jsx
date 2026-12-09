import { asset } from "../../utils";

/** Zone vide (capture à venir) : cercle pointillé + libellé. */
export function Placeholder({ title = "Capture à venir", hint = "Ajoutée prochainement" }) {
  return (
    <div className="placeholder" role="img" aria-label={`${title}. ${hint}`}>
      <span className="placeholder__plus" aria-hidden="true">+</span>
      <strong>{title}</strong>
      <span>{hint}</span>
    </div>
  );
}

/**
 * Capture d'écran d'un projet, dans un cadre de fenêtre de navigateur.
 * Sans image (`src` vide), affiche un emplacement discret à remplacer.
 */
export default function ProjectShot({ src, alt, address, title = "Capture principale, ordinateur", hint = "Format 16:9 · à venir" }) {
  return (
    <figure className="shot">
      <div className="shot__bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {address && <span className="shot__url">{address}</span>}
      </div>
      {src ? (
        <img className="shot__img" src={asset(src)} alt={alt} loading="lazy" />
      ) : (
        <Placeholder title={title} hint={hint} />
      )}
    </figure>
  );
}
