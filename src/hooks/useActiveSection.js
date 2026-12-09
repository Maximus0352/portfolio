import { useEffect, useState } from "react";

/** Renvoie l'id de la section actuellement visible (pour surligner le menu), ou null en haut de page. */
export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const update = () => {
      let current = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
      setActive(atBottom ? ids[ids.length - 1] : current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids, enabled]);

  return active;
}
