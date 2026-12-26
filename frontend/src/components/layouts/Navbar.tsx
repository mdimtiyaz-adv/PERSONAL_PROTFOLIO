"use client";

import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [theme, setTheme] = useState<Theme>("light");
  const lastScrollY = useRef(0);
  const themeReady = useRef(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme") as Theme | null;
    const preferredTheme =
      savedTheme ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

    document.documentElement.dataset.theme = preferredTheme;

    window.requestAnimationFrame(() => {
      themeReady.current = true;
      setTheme(preferredTheme);
    });
  }, []);

  useEffect(() => {
    if (!themeReady.current) {
      return;
    }

    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const updateNav = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current;

      setNavHidden(!menuOpen && currentScrollY >= 48 && scrollingDown);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", updateNav, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateNav);
    };
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav
      className={`navbar${navHidden ? " is-hidden" : ""}${menuOpen ? " is-menu-open" : ""}`}
      aria-label="Main navigation"
    >
      <a className="nav-logo" href="#home" aria-label="Imtiyaz Ansari, home">
        <span className="nav-logo-code" aria-hidden="true">
          <span className="nav-logo-bracket">&lt;</span>
          <span className="tag-name">Imtiyaz</span>
          <span className="nav-logo-bracket">/&gt;</span>
        </span>
      </a>

      <div className={`nav-links${menuOpen ? " is-open" : ""}`} id="main-menu">
        <a href="#home" onClick={closeMenu}>
          Home
        </a>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#education" onClick={closeMenu}>
          Education
        </a>
        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>
        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>
        <a href="#events" onClick={closeMenu}>
          Events
        </a>
        <a className="mobile-contact" href="#contact" onClick={closeMenu}>
          Contact <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"))}
        >
          <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
        </button>

        <a className="nav-contact" href="#contact" onClick={closeMenu}>
          <span className="nav-contact-label">
            Contact <span aria-hidden="true">↗</span>
          </span>
        </a>

        <button
          className={`nav-menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="main-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
