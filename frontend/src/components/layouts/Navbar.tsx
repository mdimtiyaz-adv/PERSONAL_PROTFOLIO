"use client";

import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);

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
      <a className="brand" href="#home" aria-label="Imtiyaz Ansari, home">
        <span className="brand-mark">IA</span>
      </a>

      <div className={`nav-links${menuOpen ? " is-open" : ""}`} id="main-menu">
        <a href="#home" onClick={closeMenu}>
          Home
        </a>
        <a href="#about" onClick={closeMenu}>
          About
        </a>
        <a href="#skills" onClick={closeMenu}>
          Skills
        </a>
        <a href="#projects" onClick={closeMenu}>
          Projects
        </a>
        <a className="mobile-contact" href="#contact" onClick={closeMenu}>
          Contact <span aria-hidden="true">↗</span>
        </a>
      </div>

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
    </nav>
  );
}
