import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../../services/api";
import { Search, Filter, Star, Clock, CheckCircle2, ArrowRight } from "lucide-react";

export const DirectorioAsistentes = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [asistentes, setAsistentes] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [busqueda, setBusqueda] = useState(searchParams.get("busqueda") || "");
  const [especialidad, setEspecialidad] = useState(searchParams.get("especializacion") || "");
  const [minRating, setMinRating] = useState(searchParams.get("minRating") || "");
  const [soloDisponibles, setSoloDisponibles] = useState(searchParams.get("disponible") === "true");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/especializaciones")
      .then(res => {
        if (res.success && Array.isArray(res.data)) {
          setEspecialidades(res.data);
        }
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    buscar();
  }, [searchParams]);

  const buscar = async () => {
    setLoading(true);
    const params = {};
    if (busqueda) params.busqueda = busqueda;
    if (especialidad) params.especializacion = especialidad;
    if (minRating) params.minRating = minRating;
    if (soloDisponibles) params.disponible = "true";

    try {
      const res = await api.get("/api/asistentes", params);
      if (res.success && Array.isArray(res.data)) {
        setAsistentes(res.data);
      }
    } catch (err) {
      console.error("Error al buscar asistentes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAplicarFiltros = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (busqueda) params.set("busqueda", busqueda);
    if (especialidad) params.set("especializacion", especialidad);
    if (minRating) params.set("minRating", minRating);
    if (soloDisponibles) params.set("disponible", "true");
    setSearchParams(params);
  };

  const handleLimpiarFiltros = () => {
    setBusqueda("");
    setEspecialidad("");
    setMinRating("");
    setSoloDisponibles(false);
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="app-container">
      
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Directorio de Asistentes Sanitarios</h1>
        <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>Encuentra profesionales calificados según su especialidad, disponibilidad y valoraciones</p>
      </div>

      {/* Barra de Filtros */}
      <div className="glass-card" style={{ padding: "1.75rem", marginBottom: "2.5rem" }}>
        <form onSubmit={handleAplicarFiltros} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", alignItems: "flex-end" }}>
          
          <div>
            <label className="form-label" style={{ fontSize: "0.8rem" }}>Buscar por nombre o palabra clave</label>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: "2.25rem" }}
                placeholder="Ej. Alejandra..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
              <Search size={16} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)" }} />
            </div>
          </div>

          <div>
            <label className="form-label" style={{ fontSize: "0.8rem" }}>Especialidad</label>
            <select
              className="form-select"
              value={especialidad}
              onChange={(e) => setEspecialidad(e.target.value)}
            >
              <option value="">Todas las especialidades</option>
              {especialidades.map(esp => (
                <option key={esp.id} value={esp.id}>{esp.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="form-label" style={{ fontSize: "0.8rem" }}>Puntuación Mínima</label>
            <select
              className="form-select"
              value={minRating}
              onChange={(e) => setMinRating(e.target.value)}
            >
              <option value="">Cualquier puntuación</option>
              <option value="4.5">4.5 o más ⭐</option>
              <option value="4.0">4.0 o más ⭐</option>
              <option value="3.0">3.0 o más ⭐</option>
            </select>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.65rem" }}>
              <input
                type="checkbox"
                id="chkDisp"
                checked={soloDisponibles}
                onChange={(e) => setSoloDisponibles(e.target.checked)}
                style={{ accentColor: "var(--primary)", width: "16px", height: "16px" }}
              />
              <label htmlFor="chkDisp" style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--dark)", cursor: "pointer" }}>
                Solo disponibles hoy
              </label>
            </div>

            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1, padding: "0.65rem" }}>
                <Filter size={16} /> Filtrar
              </button>
              <button type="button" onClick={handleLimpiarFiltros} className="btn btn-secondary btn-sm">
                Limpiar
              </button>
            </div>
          </div>

        </form>
      </div>

      {/* Grid de Asistentes */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem" }}>
          <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
          <p style={{ color: "var(--gray-500)" }}>Buscando profesionales...</p>
        </div>
      ) : asistentes.length === 0 ? (
        <div className="glass-card" style={{ padding: "3rem", textAlign: "center", color: "var(--gray-500)" }}>
          No se encontraron asistentes sanitarios con los filtros seleccionados.
        </div>
      ) : (
        <div className="grid-cols-auto">
          {asistentes.map(ast => {
            const nombreCompleto = ast.usuario ? `${ast.usuario.nombre} ${ast.usuario.apellido}` : "Asistente Sanitario";
            return (
              <div key={ast.id} className="glass-card interactive-card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column" }}>
                
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <img
                    src={ast.foto || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=150&auto=format&fit=crop&q=80"}
                    alt={nombreCompleto}
                    style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--primary-border)" }}
                  />
                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.2rem" }}>{nombreCompleto}</h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <span className="badge badge-warning">
                        <Star size={12} fill="#f59e0b" /> {ast.valoracion_promedio || "5.0"} ({ast.total_valoraciones || 0})
                      </span>
                      <span className={`badge ${ast.disponible ? "badge-success" : "badge-neutral"}`}>
                        {ast.disponible ? "Disponible" : "No disponible"}
                      </span>
                    </div>
                  </div>
                </div>

                <p style={{ color: "var(--gray-700)", fontSize: "0.875rem", marginBottom: "1rem", flex: "1 0 auto" }}>
                  {ast.descripcion || "Asistente sanitario capacitado para cuidados domiciliarios y acompañamiento."}
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginBottom: "1.25rem" }}>
                  {(ast.especializaciones || []).map(e => (
                    <span key={e.id} className="badge badge-neutral" style={{ fontSize: "0.725rem" }}>{e.nombre}</span>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--gray-300)", paddingTop: "1rem", marginTop: "auto" }}>
                  <div>
                    <span style={{ fontSize: "0.75rem", color: "var(--gray-500)", display: "block" }}>Tarifa estimada</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--primary)" }}>${ast.tarifa_hora || 15}/h</span>
                  </div>
                  <Link to={`/familiar/asistentes/${ast.id}`} className="btn btn-primary btn-sm">
                    Ver Perfil <ArrowRight size={14} />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
