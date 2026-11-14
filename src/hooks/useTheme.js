import { useCallback, useEffect, useState } from "react";

const KEY = "theme";

function readTheme() {
  const applied = document.documentElement.getAttribute("data-theme");
  return applied === "dark" ? "dark" : "light";
}

/** Thème clair/sombre, mémorisé dans localStorage (le script de index.html l'applique avant le rendu). */
export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      /* stockage indisponible : le thème reste valable pour la session */
    }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return { theme, toggle };
}
