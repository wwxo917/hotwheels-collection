import React, { useState } from "react";
import { colorCategoria, iconoCategoria } from "../data";

export default function AutoCard({ auto, onToggleObtenido, onToggleFavorito }) {
  const [imgError, setImgError] = useState(false);

  const colorCat = colorCategoria[auto.categoria] || "var(--orange)";
  const iconCat = iconoCategoria[auto.categoria] || "fa-car";

  const fallbackImg = `https://via.placeholder.com/400x280/${colorCat.replace("#", "")}1a/ffffff?text=${encodeURIComponent(auto.nombre)}`;

  return (
    <div className={`auto-card fade-in-up ${auto.obtenido ? "obtenido" : ""}`}>
      {/* Image */}
      <div className="auto-card-img-wrap">
        <img
          src={imgError ? fallbackImg : auto.imagen}
          alt={auto.nombre}
          onError={() => setImgError(true)}
          loading="lazy"
        />

        {/* Categoria badge */}
        <span
          className="badge-categoria"
          style={{ color: colorCat, borderColor: colorCat }}
        >
          <i className={`fas ${iconCat} me-1`} />
          {auto.categoria}
        </span>

        {/* Obtenido overlay */}
        <div className={`badge-obtenido-overlay ${auto.obtenido ? "si" : "no"}`}>
          <i className={`fas ${auto.obtenido ? "fa-check" : "fa-xmark"}`} />
        </div>
      </div>

      {/* Body */}
      <div className="auto-card-body">
        <div className="auto-card-nombre">{auto.nombre}</div>
        <div className="auto-card-año">
          <i className="fas fa-calendar-alt me-1" style={{ color: "var(--text-muted)" }} />
          {auto.año}
        </div>

        {/* Actions */}
        <div className="auto-card-actions">
          <button
            className={`btn-hw btn-hw-obtenido ${auto.obtenido ? "active" : ""}`}
            onClick={() => onToggleObtenido(auto.id)}
            title={auto.obtenido ? "Marcar como faltante" : "Marcar como obtenido"}
          >
            <i className={`fas ${auto.obtenido ? "fa-check-circle" : "fa-circle-dot"}`} />
            {auto.obtenido ? "Obtenido" : "Faltante"}
          </button>

          <button
            className={`btn-hw btn-hw-fav ${auto.favorito ? "active" : ""}`}
            onClick={() => onToggleFavorito(auto.id)}
            title={auto.favorito ? "Quitar de favoritos" : "Añadir a favoritos"}
          >
            <i className={`${auto.favorito ? "fas" : "far"} fa-star`} />
          </button>
        </div>
      </div>
    </div>
  );
}
