import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import { navigation, site } from "../data/content.js";
import { useScrollProgress } from "../hooks.js";

function lireTheme() {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function useTheme() {
  const [theme, setTheme] = useState(lireTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f7f7f4" : "#000000");
    try {
      localStorage.setItem("miroir-theme", theme);
    } catch {
      /* stockage indisponible : le choix vaut pour cette visite */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "light" ? "dark" : "light"))];
}

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();
  const [theme, basculer] = useTheme();
  const clair = theme === "light";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOuvert(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header__inner">
        <a href="#top" className="brand" aria-label={`${site.nom}, retour en haut`}>
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="" width="36" height="36" />
          <span>{site.nom}</span>
        </a>

        <div className="header__actions">
        <button
          className="theme-toggle"
          onClick={basculer}
          aria-label={clair ? "Passer au thème sombre" : "Passer au thème clair"}
          title={clair ? "Thème sombre" : "Thème clair"}
        >
          <Icon name={clair ? "moon" : "sun"} />
        </button>
        <button
          className="header__toggle"
          aria-expanded={ouvert}
          aria-controls="menu"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOuvert((o) => !o)}
        >
          <Icon name={ouvert ? "close" : "menu"} />
        </button>
        </div>

        <nav id="menu" className={`nav ${ouvert ? "is-open" : ""}`} aria-label="Navigation principale">
          <ul>
            {navigation.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={() => setOuvert(false)}>{n.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary btn--small" href="#participer" onClick={() => setOuvert(false)}>
            Devenir testeur
          </a>
        </nav>
      </div>
      <span className="header__progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
