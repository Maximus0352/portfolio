import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ theme, onToggle }) {
  const next = theme === "dark" ? "clair" : "sombre";
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onToggle}
      aria-label={`Passer en thème ${next}`}
      title={`Thème ${next}`}
    >
      {theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  );
}
