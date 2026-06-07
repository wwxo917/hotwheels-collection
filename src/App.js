import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { autos as autosIniciales } from "./data";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import MiColeccion from "./pages/MiColeccion";
import Categorias from "./pages/Categorias";
import "./index.css";

// ── Splash Screen ──
function SplashScreen({ onDone }) {
  const speedLines = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    width: `${120 + Math.random() * 200}px`,
    duration: `${1.5 + Math.random() * 2}s`,
    delay: `${Math.random() * 2}s`,
    opacity: 0.15 + Math.random() * 0.3,
  }));

  useEffect(() => {
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className="splash-screen">
      <div className="splash-speed-lines">
        {speedLines.map((l) => (
          <div
            key={l.id}
            className="splash-speed-line"
            style={{
              top: l.top,
              width: l.width,
              animationDuration: l.duration,
              animationDelay: l.delay,
              "--opacity": l.opacity,
            }}
          />
        ))}
      </div>

      <div className="splash-logo">HOT WHEELS</div>
      <div className="splash-tagline">
        <i className="fas fa-fire-flame-curved me-2" />
        Gestión de Colección
      </div>
      <div className="splash-loader" />
      <div
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: "0.75rem",
          letterSpacing: "0.3em",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          marginTop: "0.5rem",
        }}
      >
        Cargando tu garage...
      </div>
    </div>
  );
}

// ── App Principal ──
export default function App() {
  const [autos, setAutos] = useState(autosIniciales);
  const [cargando, setCargando] = useState(true);

  const toggleObtenido = (id) => {
    setAutos((prev) =>
      prev.map((a) => (a.id === id ? { ...a, obtenido: !a.obtenido } : a))
    );
  };

  const toggleFavorito = (id) => {
    setAutos((prev) =>
      prev.map((a) => (a.id === id ? { ...a, favorito: !a.favorito } : a))
    );
  };

  const stats = {
    total: autos.length,
    obtenidos: autos.filter((a) => a.obtenido).length,
    faltantes: autos.filter((a) => !a.obtenido).length,
    favoritos: autos.filter((a) => a.favorito).length,
    categorias: [...new Set(autos.map((a) => a.categoria))].length,
  };

  return (
    <>
      {cargando && <SplashScreen onDone={() => setCargando(false)} />}

      <Router>
        <Navbar stats={stats} />
        <main>
          <Routes>
            <Route
              path="/"
              element={<Inicio autos={autos} stats={stats} />}
            />
            <Route
              path="/coleccion"
              element={
                <MiColeccion
                  autos={autos}
                  onToggleObtenido={toggleObtenido}
                  onToggleFavorito={toggleFavorito}
                />
              }
            />
            <Route
              path="/categorias"
              element={
                <Categorias
                  autos={autos}
                  onToggleObtenido={toggleObtenido}
                  onToggleFavorito={toggleFavorito}
                />
              }
            />
          </Routes>
        </main>
        <footer className="hw-footer">
          <i className="fas fa-fire-flame-curved me-2" style={{ color: "var(--orange)" }} />
          Hot Wheels Collection Manager &mdash; Colección en llamas
          <i className="fas fa-fire-flame-curved ms-2" style={{ color: "var(--orange)" }} />
        </footer>
      </Router>
    </>
  );
}
