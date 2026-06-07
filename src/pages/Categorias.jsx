import React, { useState, useEffect, useRef } from "react";
import AutoCard from "../components/AutoCard";
import { categorias, colorCategoria, iconoCategoria } from "../data";

function ProgressBar({ pct, color }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(pct), 100);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [pct]);

  return (
    <div ref={ref} className="hw-progress-wrap" style={{ height: 8 }}>
      <div
        className="hw-progress-bar"
        style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, ${color}cc)`,
          boxShadow: `0 0 12px ${color}80`,
          transition: "width 1s cubic-bezier(0.25,0.8,0.25,1)",
        }}
      />
    </div>
  );
}

function CatAccordion({ cat, autos, onToggleObtenido, onToggleFavorito, isOpen, onToggle }) {
  const catAutos = autos.filter((a) => a.categoria === cat);
  const obtenidos = catAutos.filter((a) => a.obtenido).length;
  const pct = catAutos.length > 0
    ? Math.round((obtenidos / catAutos.length) * 100)
    : 0;
  const color = colorCategoria[cat] || "var(--orange)";
  const icon = iconoCategoria[cat] || "fa-car";

  return (
    <div className={`cat-card ${isOpen ? "active-cat" : ""}`}>
      {/* Header */}
      <div className="cat-header" onClick={onToggle}>
        <div className="cat-header-left">
          <div
            className="cat-icon-wrap"
            style={{
              background: `${color}18`,
              border: `1px solid ${color}40`,
              color,
              boxShadow: isOpen ? `0 0 16px ${color}40` : "none",
              transition: "box-shadow 0.3s ease",
            }}
          >
            <i className={`fas ${icon}`} />
          </div>

          <div>
            <div className="cat-name">{cat}</div>
            <div className="cat-stats">
              {obtenidos}/{catAutos.length} obtenidos &mdash; {pct}%
            </div>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          {/* Mini progress */}
          <div style={{ width: 80, display: "none" }} className="d-md-block">
            <ProgressBar pct={pct} color={color} />
          </div>

          <span
            className="glow-chip"
            style={{
              background: `${color}18`,
              border: `1px solid ${color}35`,
              color,
            }}
          >
            {catAutos.length} modelos
          </span>

          <i className="fas fa-chevron-down cat-chevron" />
        </div>
      </div>

      {/* Body: expanded content */}
      {isOpen && (
        <div className="cat-body">
          {/* Progress bar */}
          <div className="mb-4">
            <div
              className="d-flex justify-content-between align-items-center mb-2"
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              <span style={{ color: "var(--text-muted)" }}>
                <i className="fas fa-gauge me-1" />
                Progreso de categoría
              </span>
              <span style={{ color }}>
                <strong>{pct}%</strong> — {obtenidos} de {catAutos.length}
              </span>
            </div>
            <ProgressBar pct={pct} color={color} />
          </div>

          {/* Quick stats row */}
          <div className="d-flex flex-wrap gap-2 mb-4">
            <span className="glow-chip orange">
              <i className="fas fa-check-circle me-1" />
              {obtenidos} obtenidos
            </span>
            <span
              className="glow-chip"
              style={{
                background: "rgba(245,0,87,0.1)",
                border: "1px solid rgba(245,0,87,0.25)",
                color: "var(--pink)",
              }}
            >
              <i className="fas fa-circle-xmark me-1" />
              {catAutos.length - obtenidos} faltantes
            </span>
            <span className="glow-chip yellow">
              <i className="fas fa-star me-1" />
              {catAutos.filter((a) => a.favorito).length} favoritos
            </span>
          </div>

          {/* Auto grid */}
          <div className="row g-3">
            {catAutos.map((auto, i) => (
              <div
                key={auto.id}
                className="col-12 col-md-6 col-lg-4"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <AutoCard
                  auto={auto}
                  onToggleObtenido={onToggleObtenido}
                  onToggleFavorito={onToggleFavorito}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Categorias({ autos, onToggleObtenido, onToggleFavorito }) {
  const [abierta, setAbierta] = useState(categorias[0]);

  const toggle = (cat) => {
    setAbierta((prev) => (prev === cat ? null : cat));
  };

  const catStats = categorias.map((cat) => {
    const catAutos = autos.filter((a) => a.categoria === cat);
    const obtenidos = catAutos.filter((a) => a.obtenido).length;
    return { cat, total: catAutos.length, obtenidos };
  });

  const totalGlobal = autos.length;
  const totalObtenidos = autos.filter((a) => a.obtenido).length;

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Header */}
        <p className="page-subtitle">
          <i className="fas fa-fire-flame-curved me-2" style={{ color: "var(--orange)" }} />
          Garage por tipo
        </p>
        <h1 className="page-title mb-4">
          Por <span>Categorías</span>
        </h1>

        {/* Overview pills */}
        <div className="row g-3 mb-5">
          {catStats.map(({ cat, total, obtenidos }, i) => {
            const color = colorCategoria[cat] || "var(--orange)";
            const icon = iconoCategoria[cat] || "fa-car";
            const pct = total > 0 ? Math.round((obtenidos / total) * 100) : 0;

            return (
              <div key={cat} className="col-6 col-md-4 col-lg-2-4">
                <div
                  className="stat-card fade-in-up"
                  style={{
                    "--accent": color,
                    animationDelay: `${i * 0.08}s`,
                    cursor: "pointer",
                    borderColor: abierta === cat ? color : undefined,
                    boxShadow:
                      abierta === cat
                        ? `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${color}60, 0 0 20px ${color}20`
                        : undefined,
                  }}
                  onClick={() => {
                    toggle(cat);
                    setTimeout(() => {
                      document
                        .getElementById(`cat-${cat}`)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }, 100);
                  }}
                >
                  <span className="stat-icon">
                    <i className={`fas ${icon}`} />
                  </span>
                  <div className="stat-number">{pct}%</div>
                  <div className="stat-label">{cat}</div>
                  <div style={{ marginTop: "0.5rem" }}>
                    <ProgressBar pct={pct} color={color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hw-divider" />

        {/* Section title */}
        <div className="hw-section-header mb-4">
          <span className="hw-section-title">
            Detalle por <span>Categoría</span>
          </span>
          <div className="hw-section-line" />
          <span
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              letterSpacing: "0.1em",
              whiteSpace: "nowrap",
            }}
          >
            {totalObtenidos}/{totalGlobal} total
          </span>
        </div>

        {/* Accordions */}
        <div>
          {categorias.map((cat) => (
            <div key={cat} id={`cat-${cat}`}>
              <CatAccordion
                cat={cat}
                autos={autos}
                onToggleObtenido={onToggleObtenido}
                onToggleFavorito={onToggleFavorito}
                isOpen={abierta === cat}
                onToggle={() => toggle(cat)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
