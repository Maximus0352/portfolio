import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";
import Button from "../ui/Button";
import { navLinks, profile } from "../../data/profile";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useSectionNav } from "../../hooks/useSectionNav";
import { asset } from "../../utils";

const ids = navLinks.map((l) => l.id);

/** Initiales du logo : « Maximin Ferdino » → « MF ». */
const initials = profile.firstName
  .split(" ")
  .map((w) => w[0])
  .join("")
  .toUpperCase();

export default function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const active = useActiveSection(ids, onHome);
  const goTo = useSectionNav();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ferme le menu mobile avec Échap
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Repasse en affichage normal si on agrandit la fenêtre
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 861px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleNav = (e, id) => {
    e.preventDefault();
    setOpen(false);
    goTo(id);
  };

  return (
    <header className={`header${scrolled ? " header--scrolled" : ""}`}>
      <div className="container header__inner">
        <Link
          className="logo"
          to="/"
          aria-label={`${profile.firstName}, retour à l'accueil`}
          onClick={() => {
            setOpen(false);
            if (onHome) window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className="logo__mark">{initials}</span>
          <span className="logo__name">{profile.firstName}</span>
        </Link>

        <nav id="menu" className={`nav${open ? " nav--open" : ""}`} aria-label="Navigation principale">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="nav__link"
              aria-current={onHome && active === l.id ? "true" : undefined}
              onClick={(e) => handleNav(e, l.id)}
            >
              {l.label}
            </a>
          ))}
          <div className="nav__extra">
            <Button variant="secondary" icon={Download} href={asset(profile.contact.cv.url)} external>
              Télécharger mon CV
            </Button>
            <Button variant="primary" href="#contact" onClick={(e) => handleNav(e, "contact")}>
              Me contacter
            </Button>
          </div>
        </nav>

        <div className="header__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <Button className="header__contact" variant="primary" size="sm" href="#contact" onClick={(e) => handleNav(e, "contact")}>
            Me contacter
          </Button>
          <button
            type="button"
            className="icon-btn burger"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
