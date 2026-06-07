import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar({ stats }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pct = stats.total > 0
    ? Math.round((stats.obtenidos / stats.total) * 100)
    : 0;

  return (
    <nav
      className="hw-navbar navbar navbar-expand-lg"
      style={{
        boxShadow: scrolled
          ? "0 4px 40px rgba(255,87,34,0.35)"
          : "0 4px 30px rgba(255,87,34,0.25)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <div className="container">
        {/* Brand */}
        <NavLink className="navbar-brand" to="/">
          <span className="brand-icon">
            <i className="fas fa-fire-flame-curved" />
          </span>
          HOT WHEELS
        </NavLink>

        {/* Toggler */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <i
            className={`fas ${isOpen ? "fa-xmark" : "fa-bars"}`}
            style={{ color: "var(--orange)", fontSize: "1.2rem" }}
          />
        </button>

        {/* Links */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto gap-1">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/"
                end
                onClick={() => setIsOpen(false)}
              >
                <i className="fas fa-gauge-high me-1" />
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/coleccion"
                onClick={() => setIsOpen(false)}
              >
                <i className="fas fa-car me-1" />
                Mi Colección
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                to="/categorias"
                onClick={() => setIsOpen(false)}
              >
                <i className="fas fa-layer-group me-1" />
                Categorías
              </NavLink>
            </li>
          </ul>

          {/* Right side chip */}
          <div className="d-flex align-items-center gap-2 ms-auto">
            <div
              className="glow-chip orange"
              title={`${stats.obtenidos}/${stats.total} obtenidos`}
            >
              <i className="fas fa-check-double" />
              {pct}% completo
            </div>
            <div className="glow-chip yellow">
              <i className="fas fa-star" />
              {stats.favoritos}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
