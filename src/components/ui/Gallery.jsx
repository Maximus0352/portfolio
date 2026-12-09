import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Placeholder } from "./ProjectShot";
import { asset } from "../../utils";

/**
 * Galerie horizontale de captures (défilement tactile + flèches).
 * `items` : [{ src, alt }] ; vide => 3 emplacements « Capture n ».
 */
export default function Gallery({ items, name }) {
  const list = items.length ? items : [null, null, null];
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0];
    const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0) : 1;
    const max = el.scrollWidth - el.clientWidth;
    const atEnd = el.scrollLeft >= max - 2;
    const atStart = el.scrollLeft <= 2;
    setIndex(atEnd && max > 2 ? list.length - 1 : Math.min(list.length - 1, Math.round(el.scrollLeft / step)));
    setEdges({ start: atStart, end: atEnd });
  }, [list.length]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const go = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.children[0];
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || 0);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="gallery" role="group" aria-roledescription="carrousel" aria-label={`Galerie de ${name}`}>
      <div className="gallery__head">
        <span aria-live="polite">
          Galerie · {index + 1} / {list.length}
        </span>
        <div className="gallery__nav">
          <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={edges.start} aria-label="Capture précédente">
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button type="button" className="icon-btn" onClick={() => go(1)} disabled={edges.end} aria-label="Capture suivante">
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="gallery__track" ref={trackRef} onScroll={sync} tabIndex={0} aria-label="Captures d'écran, défilement horizontal">
        {list.map((s, i) => (
          <figure className="gallery__item" key={s?.src ?? `empty-${i}`}>
            {s ? (
              <img src={asset(s.src)} alt={s.alt ?? `${name}, capture ${i + 1}`} loading="lazy" />
            ) : (
              <Placeholder title={`Capture ${i + 1}`} hint="À venir" />
            )}
          </figure>
        ))}
      </div>

      <div className="gallery__dots" aria-hidden="true">
        {list.map((_, i) => (
          <span key={i} className={i === index ? "is-active" : ""} />
        ))}
      </div>
    </div>
  );
}
