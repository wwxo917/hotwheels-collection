import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import AutoCard from "../components/AutoCard";
import StatCard from "../components/StatCard";

const SPEED_LINES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  top: `${5 + i * 6.5}%`,
  width: `${100 + Math.random() * 300}px`,
  duration: `${2 + Math.random() * 3}s`,
  delay: `${Math.random() * 3}s`,
  opacity: 0.1 + Math.random() * 0.2,
}));



export default function Inicio({ autos, stats }) {
  const pct = stats.total > 0
    ? Math.round((stats.obtenidos / stats.total) * 100)
    : 0;


  const destacados = [...autos]
    .sort((a, b) => (b.favorito ? 1 : 0) - (a.favorito ? 1 : 0))
    .slice(0, 3);

  return (
    <>
      {/* ── HERO ──*/}
      <section className="hw-hero">
        <div className="hero-bg-layer" />

        <div className="hero-speed-lines">
          {SPEED_LINES.map((l) => (
            <div
              key={l.id}
              className="hero-speed-line"
              style={{
                top: l.top,
                "--width": l.width,
                "--duration": l.duration,
                "--delay": l.delay,
                "--opacity": l.opacity,
              }}
            />
          ))}
        </div>

        <div className="container hero-content px-3 px-md-4 py-5">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <div className="hero-eyebrow fade-in-up">
                <i className="fas fa-fire-flame-curved" />
                Colección en llamas
              </div>

              <h1 className="hero-title fade-in-up fade-in-up-1">
                <span className="line-1">Tu Garage</span>
                <span className="line-2">Hot Wheels</span>
              </h1>

              <p className="hero-subtitle fade-in-up fade-in-up-2">
                Gestiona tu colección de miniaturas con estilo. Rastrea los obtenidos,
                los que faltan y tus favoritos — todo en un solo lugar.
              </p>

              <div className="d-flex flex-wrap gap-3 fade-in-up fade-in-up-3">
                <Link to="/coleccion" className="btn-hw btn-hw-primary px-4 py-3">
                  <i className="fas fa-car me-2" />
                  Ver Colección
                </Link>
                <Link to="/categorias" className="btn-hw btn-hw-outline px-4 py-3">
                  <i className="fas fa-layer-group me-2" />
                  Explorar Categorías
                </Link>
              </div>
            </div>

            {/* Progress ring / big number */}
            <div className="col-lg-5 text-center mt-5 mt-lg-0 fade-in-up fade-in-up-4">
              <div
                style={{
                  display: "inline-flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(5rem, 15vw, 10rem)",
                    fontWeight: 900,
                    lineHeight: 1,
                    background:
                      "linear-gradient(135deg, var(--orange) 0%, var(--yellow) 60%, var(--pink) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    filter: "drop-shadow(0 0 40px rgba(255,87,34,0.4))",
                  }}
                >
                  {pct}%
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "0.85rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                  }}
                >
                  Completado
                </div>
                <div className="hw-progress-wrap mt-2" style={{ width: 220 }}>
                  <div
                    className="hw-progress-bar"
                    style={{
                      width: `${pct}%`,
                      background:
                        "linear-gradient(90deg, var(--orange), var(--yellow))",
                      boxShadow: "0 0 12px rgba(255,87,34,0.6)",
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: "0.8rem",
                    color: "var(--text-muted)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {stats.obtenidos} de {stats.total} modelos
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="page-wrapper" style={{ paddingTop: "4rem" }}>
        <div className="container">
          {/* Stat cards */}
          <div className="hw-section-header">
            <span className="hw-section-title">
              <span>Dashboard</span> de Colección
            </span>
            <div className="hw-section-line" />
          </div>

          <div className="row g-3 mb-5">
            <div className="col-6 col-md-4 col-lg-2-4">
              <StatCard
                icon="fa-cars"
                number={stats.total}
                label="Total"
                accent="var(--cyan)"
                delay="0.1s"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2-4">
              <StatCard
                icon="fa-check-circle"
                number={stats.obtenidos}
                label="Obtenidos"
                accent="var(--orange)"
                delay="0.2s"
              />
            </div>
            <div className="col-6 col-md-4 col-lg-2-4">
              <StatCard
                icon="fa-circle-xmark"
                number={stats.faltantes}
                label="Faltantes"
                accent="var(--pink)"
                delay="0.3s"
              />
            </div>
            <div className="col-6 col-md-6 col-lg-2-4">
              <StatCard
                icon="fa-star"
                number={stats.favoritos}
                label="Favoritos"
                accent="var(--yellow)"
                delay="0.4s"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-2-4">
              <StatCard
                icon="fa-layer-group"
                number={stats.categorias}
                label="Categorías"
                accent="var(--blue)"
                delay="0.5s"
              />
            </div>
          </div>

          <div className="hw-divider" />

          {/* Destacados */}
          <div className="hw-section-header d-flex flex-wrap align-items-center gap-2">
            <span className="hw-section-title">
              <i
                className="fas fa-star me-2"
                style={{ color: "var(--yellow)", fontSize: "1rem" }}
              />
              Modelos <span>Destacados</span>
            </span>

            {/* Línea decorativa */}
            <div className="hw-section-line flex-grow-1 d-none d-md-block" />

            <Link
              to="/coleccion"
              className="btn-hw btn-hw-outline"
              style={{ whiteSpace: "nowrap" }}
            >
              Ver todos <i className="fas fa-arrow-right ms-1" />
            </Link>
          </div>

          <div className="row g-4">
            {destacados.map((auto, i) => (
              <div key={auto.id} className={`col-12 col-md-6 col-lg-4 fade-in-up fade-in-up-${i + 1}`}>
                <AutoCard
                  auto={auto}
                  onToggleObtenido={() => {}}
                  onToggleFavorito={() => {}}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-4">
            <Link to="/coleccion" className="btn-hw btn-hw-primary px-5 py-3">
              <i className="fas fa-car me-2" />
              Ver Colección Completa
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
