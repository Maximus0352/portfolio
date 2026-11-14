import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * Navigation vers une section de la page d'accueil, depuis n'importe quelle page.
 * - Sur l'accueil : défilement doux.
 * - Ailleurs (fiche projet) : retour à l'accueil puis défilement (voir pages/Home.jsx).
 */
export function useSectionNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (id) => {
      if (pathname === "/") {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        navigate("/", { state: { scrollTo: id } });
      }
    },
    [pathname, navigate]
  );
}
