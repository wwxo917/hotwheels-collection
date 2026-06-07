import React, { useState, useMemo } from "react";
import AutoCard from "../components/AutoCard";
import { categorias } from "../data";

const FILTROS = [
  { key: "todos", label: "Todos", icon: "fa-grip" },
  { key: "obtenidos", label: "Obtenidos", icon: "fa-check-circle" },
  { key: "faltantes", label: "Faltantes", icon: "fa-circle-xmark" },
  { key: "favoritos", label: "Favoritos", icon: "fa-star" },
];

export default function MiColeccion({ autos, onToggleObtenido, onToggleFavorito }) {
  const [busqueda, setBusqueda] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("todos");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");

  const autosFiltrados = useMemo(() => {
    return autos.filter((auto) => {
      const coincideBusqueda =
        busqueda.trim() === "" ||
        auto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        auto.categoria.toLowerCase().includes(busqueda.toLowerCase()) ||
        String(auto.año).includes(busqueda);

      const coincideEstado =
        filtroEstado === "todos" ||
        (filtroEstado === "obtenidos" && auto.obtenido) ||
        (filtroEstado === "faltantes" && !auto.obtenido) ||
        (filtroEstado === "favoritos" && auto.favorito);

      const coincideCategoria =
        filtroCategoria === "todas" || auto.categoria === filtroCategoria;

      return coincideBusqueda && coincideEstado && coincideCategoria;
    });
  }, [autos, busqueda, filtroEstado, filtroCategoria]);

  const totalObtenidos = autos.filter((a) => a.obtenido).length;
  const pct = Math.round((totalObtenidos / autos.length) * 100);

  return (
    <div className="page-wrapper">
      <div className="container">
        {/* Header */}
        <div className="row align-items-end mb-4">
          <div className="col-lg-8">
            <p className="page-subtitle">
              <i className="fas fa-fire-flame-curved me-2" style={{ color: "var(--orange)" }} />
              Garage Personal
            </p>
            <h1 className="page-title">
              Mi <span>Colección</span>
            </h1>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <div className="glow-chip orange d-inline-flex mb-2">
              <i className="fas fa-chart-pie me-1" />
              {totalObtenidos}/{autos.length} obtenidos
            </div>
            <div className="hw-progress-wrap">
              <div
                className="hw-progress-bar"
                style={{
                  width: `${pct}%`,
                  background: "linear-gradient(90deg, var(--orange), var(--yellow))",
                  boxShadow: "0 0 10px rgba(255,87,34,0.5)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="row mb-3">
          <div className="col-12 col-md-6 col-lg-5">
            <div className="hw-search-wrap">
              <i className="fas fa-magnifying-glass hw-search-icon" />
              <input
                type="text"
                className="hw-search"
                placeholder="Buscar por nombre, categoría o año..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Filters: Estado */}
        <div className="filter-pills-wrap mb-2">
          {FILTROS.map((f) => (
            <button
              key={f.key}
              className={`filter-pill ${filtroEstado === f.key ? "active" : ""}`}
              onClick={() => setFiltroEstado(f.key)}
            >
              <i className={`fas ${f.icon} me-1`} />
              {f.label}
            </button>
          ))}
        </div>

        {/* Filters: Categoria */}
        <div className="filter-pills-wrap mb-4">
          <button
            className={`filter-pill ${filtroCategoria === "todas" ? "active" : ""}`}
            onClick={() => setFiltroCategoria("todas")}
            style={{ "--pill-color": "var(--cyan)" }}
          >
            <i className="fas fa-layer-group me-1" />
            Todas las categorías
          </button>
          {categorias.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${filtroCategoria === cat ? "active" : ""}`}
              onClick={() => setFiltroCategoria(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div
          className="d-flex align-items-center gap-2 mb-4"
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: "0.85rem",
            color: "var(--text-muted)",
            letterSpacing: "0.05em",
          }}
        >
          <i className="fas fa-filter" style={{ color: "var(--orange)" }} />
          Mostrando{" "}
          <strong style={{ color: "var(--orange)" }}>
            {autosFiltrados.length}
          </strong>{" "}
          de {autos.length} modelos
          {busqueda && (
            <>
              {" · Buscando: "}
              <span
                className="glow-chip cyan"
                style={{ cursor: "pointer" }}
                onClick={() => setBusqueda("")}
                title="Limpiar búsqueda"
              >
                {busqueda} <i className="fas fa-xmark ms-1" />
              </span>
            </>
          )}
        </div>

        {/* Grid */}
        {autosFiltrados.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-car-burst" />
            <h4>Sin resultados</h4>
            <p>Ajusta los filtros o la búsqueda para encontrar tus autos.</p>
            <button
              className="btn-hw btn-hw-primary mt-3"
              onClick={() => {
                setBusqueda("");
                setFiltroEstado("todos");
                setFiltroCategoria("todas");
              }}
            >
              <i className="fas fa-rotate-left me-2" />
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="row g-4">
            {autosFiltrados.map((auto, i) => (
              <div
                key={auto.id}
                className="col-12 col-md-6 col-lg-4"
                style={{ animationDelay: `${(i % 9) * 0.06}s` }}
              >
                <AutoCard
                  auto={auto}
                  onToggleObtenido={onToggleObtenido}
                  onToggleFavorito={onToggleFavorito}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
