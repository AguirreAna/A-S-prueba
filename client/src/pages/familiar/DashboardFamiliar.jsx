import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import {
  Search,
  Calendar,
  MessageSquare,
  Star,
  User,
  Zap,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

export const DashboardFamiliar = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [servicios, setServicios] = useState([]);
  const [disponibles, setDisponibles] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [busquedaTexto, setBusquedaTexto] = useState("");
  const [selectedEsp, setSelectedEsp] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [resServicios, resDisp, resEsp] = await Promise.all([
        api.get("/api/servicios"),
        api.get("/api/asistentes/disponibles"),
        api.get("/api/especializaciones")
      ]);

      if (resServicios.success && Array.isArray(resServicios.data)) {
        setServicios(resServicios.data);
      }
      if (resDisp.success && Array.isArray(resDisp.data)) {
        setDisponibles(resDisp.data);
      }
      if (resEsp.success && Array.isArray(resEsp.data)) {
        setEspecialidades(resEsp.data);
      }
    } catch (err) {
      console.error("Error al cargar dashboard de familiar:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleBuscar = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (busquedaTexto) params.set("busqueda", busquedaTexto);
    if (selectedEsp) params.set("especializacion", selectedEsp);
    navigate(`/familiar/asistentes?${params.toString()}`);
  };

  return (
    <div className="app-container">
      
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>
            ¡Hola, {user?.nombre || "Familiar"}! 👋
          </h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>
            Encuentra cuidadores sanitarios calificados y gestiona los turnos de tu familiar.
          </p>
        </div>
        <Link to="/familiar/asistentes" className="btn btn-primary">
          <Search size={16} /> Explorar Todos los Asistentes
        </Link>
      </div>

      {/* Buscador Rápido */}
      <div className="glass-card" style={{ padding: "1.75rem", marginBottom: "2.5rem" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Search size={18} color="var(--primary)" /> Búsqueda Rápida de Profesionales
        </h3>
        
        <form onSubmit={handleBuscar} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", alignItems: "flex-end" }}>
          <div>
            <label className="form-label" style={{ fontSize: "0.8rem" }}>Nombre o palabra clave</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Alejandra, Kinesiología..."
              value={busquedaTexto}
              onChange={(e) => setBusquedaTexto(e.target.value)}
            />
          </div>

          <div>
            <label className="form-label" style={{ fontSize: "0.8rem" }}>Especialidad</label>
            <select
              className="form-select"
              value={selectedEsp}
              onChange={(e) => setSelectedEsp(e.target.value)}
            >
              <option value="">Todas las especialidades</option>
              {especialidades.map(esp => (
                <option key={esp.id} value={esp.id}>{esp.nombre}</option>
              ))}
            </select>
          </div>

          <div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "0.65rem" }}>
              Buscar Asistentes
            </button>
          </div>
        </form>
      </div>

      {/* Grid de Contenido */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        
        {/* Mis Solicitudes Recientes */}
        <div className="glass-card" style={{ padding: "1.75rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700" }}>Mis Solicitudes y Turnos</h3>
            <Link to="/familiar/servicios" className="btn btn-outline-primary btn-sm">
              Historial completo <ArrowRight size={14} />
            </Link>
          </div>

          {servicios.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2.5rem", color: "var(--gray-500)", fontSize: "0.9rem" }}>
              No has solicitado servicios aún. ¡Encuentra un asistente calificado en nuestro directorio!
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {servicios.slice(0, 4).map(s => {
                const astNombre = s.asistente?.usuario ? `${s.asistente.usuario.nombre} ${s.asistente.usuario.apellido}` : "Asistente Sanitario";
                return (
                  <div key={s.id} style={{ background: "#f8fafc", padding: "1rem 1.25rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                    <div>
                      <div style={{ fontWeight: "700", color: "var(--dark)" }}>{astNombre}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>
                        {s.fecha} a las {s.hora} hs ({s.duracion_horas || 2} hs) — <span style={{ fontWeight: "600", color: "var(--primary)" }}>${s.precio_total}</span>
                      </div>
                      <span className={`badge ${s.estado === "pendiente" ? "badge-warning" : s.estado === "aceptado" ? "badge-info" : s.estado === "finalizado" ? "badge-success" : "badge-danger"}`} style={{ marginTop: "0.35rem" }}>
                        {s.estado}
                      </span>
                    </div>

                    <Link to="/familiar/servicios" className="btn btn-secondary btn-sm">
                      Ver Detalle
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Disponibles Ahora */}
        <div className="glass-card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "700", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <Zap size={18} color="#f59e0b" /> Disponibles Hoy
            </h3>
            <Link to="/familiar/asistentes?disponible=true" style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: "600", textDecoration: "none" }}>
              Ver más
            </Link>
          </div>

          {disponibles.length === 0 ? (
            <p style={{ color: "var(--gray-400)", fontSize: "0.85rem", textAlign: "center", margin: "auto 0" }}>
              No hay asistentes con disponibilidad inmediata en este horario.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {disponibles.slice(0, 3).map(ast => (
                <div key={ast.id} style={{ background: "#f8fafc", padding: "0.85rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <img
                      src={ast.foto || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=100&auto=format&fit=crop&q=80"}
                      alt={ast.usuario?.nombre}
                      style={{ width: "42px", height: "42px", borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div>
                      <h4 style={{ fontSize: "0.9rem", fontWeight: "700", color: "var(--dark)", marginBottom: "0.1rem" }}>
                        {ast.usuario?.nombre} {ast.usuario?.apellido}
                      </h4>
                      <span style={{ fontSize: "0.75rem", color: "var(--primary)", fontWeight: "600" }}>
                        ⭐ {ast.valoracion_promedio || "5.0"}
                      </span>
                    </div>
                  </div>
                  <Link to={`/familiar/asistentes/${ast.id}`} className="btn btn-outline-primary btn-sm" style={{ padding: "0.3rem 0.75rem" }}>
                    Ver
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
