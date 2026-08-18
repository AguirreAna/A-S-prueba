import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import {
  Clock,
  CalendarCheck,
  Star,
  MessageSquare,
  UserCheck,
  CheckCircle,
  XCircle,
  ArrowRight,
  TrendingUp,
  AlertCircle
} from "lucide-react";

export const DashboardAsistente = () => {
  const { user } = useAuth();
  const [perfil, setPerfil] = useState(null);
  const [servicios, setServicios] = useState([]);
  const [valoraciones, setValoraciones] = useState([]);
  const [disponible, setDisponible] = useState(true);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [resPerfil, resServicios] = await Promise.all([
        api.get("/api/asistentes/perfil/mi-perfil"),
        api.get("/api/servicios")
      ]);

      if (resPerfil.success && resPerfil.data) {
        setPerfil(resPerfil.data);
        setDisponible(resPerfil.data.disponible);

        const resVal = await api.get(`/api/valoraciones/asistente/${resPerfil.data.id}`);
        if (resVal.success && Array.isArray(resVal.data)) {
          setValoraciones(resVal.data);
        }
      }

      if (resServicios.success && Array.isArray(resServicios.data)) {
        setServicios(resServicios.data);
      }
    } catch (err) {
      console.error("Error al cargar dashboard de asistente:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleDisponibilidad = async () => {
    setToggling(true);
    try {
      const res = await api.patch("/api/asistentes/toggle-disponibilidad");
      if (res.success) {
        setDisponible(res.disponible);
      }
    } catch (err) {
      alert("Error al actualizar disponibilidad");
    } finally {
      setToggling(false);
    }
  };

  const handleCambiarEstado = async (servicioId, nuevoEstado) => {
    try {
      const res = await api.put(`/api/servicios/${servicioId}/estado`, { estado: nuevoEstado });
      if (res.success) {
        cargarDatos();
      }
    } catch (err) {
      alert(err.message || "Error al actualizar estado");
    }
  };

  const pendientesCount = servicios.filter(s => s.estado === "pendiente").length;
  const confirmadosCount = servicios.filter(s => s.estado === "aceptado" || s.estado === "en_curso").length;

  if (loading) {
    return (
      <div className="app-container" style={{ textAlign: "center", padding: "4rem" }}>
        <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
        <p style={{ color: "var(--gray-500)" }}>Cargando panel profesional...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      
      {/* Header & Switch de Disponibilidad */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", marginBottom: "2.5rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>
            ¡Hola, {user?.nombre || "Asistente"}! 👋
          </h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>
            Gestiona tus turnos sanitarios, solicitudes de familias y perfil profesional.
          </p>
        </div>

        {/* Switch Toggle */}
        <div className="glass-card" style={{ padding: "0.75rem 1.25rem", display: "flex", alignItems: "center", gap: "1rem" }}>
          <div>
            <span style={{ fontSize: "0.85rem", fontWeight: "700", display: "block" }}>
              Estado: {disponible ? <span style={{ color: "var(--primary)" }}>Disponible</span> : <span style={{ color: "var(--danger)" }}>No Disponible</span>}
            </span>
            <span style={{ fontSize: "0.725rem", color: "var(--gray-400)" }}>Visible para nuevas solicitudes</span>
          </div>
          <button
            onClick={handleToggleDisponibilidad}
            disabled={toggling}
            className={`btn btn-sm ${disponible ? "btn-primary" : "btn-secondary"}`}
            style={{ minWidth: "95px" }}
          >
            {disponible ? "Activo" : "Pausado"}
          </button>
        </div>
      </div>

      {/* Métricas Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.25rem", marginBottom: "2.5rem" }}>
        
        <div className="glass-card" style={{ padding: "1.5rem", borderLeft: "4px solid var(--warning)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: "600" }}>Solicitudes Pendientes</span>
              <h3 style={{ fontSize: "1.85rem", fontWeight: "800", color: "var(--dark)", marginTop: "0.25rem" }}>{pendientesCount}</h3>
            </div>
            <div style={{ background: "var(--warning-light)", color: "#b45309", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Clock size={24} />
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.5rem", borderLeft: "4px solid var(--secondary)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: "600" }}>Servicios Confirmados</span>
              <h3 style={{ fontSize: "1.85rem", fontWeight: "800", color: "var(--dark)", marginTop: "0.25rem" }}>{confirmadosCount}</h3>
            </div>
            <div style={{ background: "var(--secondary-light)", color: "var(--secondary)", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CalendarCheck size={24} />
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.5rem", borderLeft: "4px solid var(--primary)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: "600" }}>Puntuación Promedio</span>
              <h3 style={{ fontSize: "1.85rem", fontWeight: "800", color: "var(--dark)", marginTop: "0.25rem" }}>
                {perfil?.valoracion_promedio || "5.0"} ⭐
              </h3>
            </div>
            <div style={{ background: "var(--primary-light)", color: "var(--primary)", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Star size={24} />
            </div>
          </div>
        </div>

        <div className="glass-card" style={{ padding: "1.5rem", borderLeft: "4px solid #a855f7" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <span style={{ fontSize: "0.8rem", color: "var(--gray-500)", fontWeight: "600" }}>Reseñas Recibidas</span>
              <h3 style={{ fontSize: "1.85rem", fontWeight: "800", color: "var(--dark)", marginTop: "0.25rem" }}>{perfil?.total_valoraciones || 0}</h3>
            </div>
            <div style={{ background: "#f3e8ff", color: "#9333ea", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TrendingUp size={24} />
            </div>
          </div>
        </div>

      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        
        {/* Solicitudes y Servicios Recientes */}
        <div className="glass-card" style={{ padding: "1.75rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700" }}>Solicitudes y Turnos Recientes</h3>
            <Link to="/asistente/servicios" className="btn btn-outline-primary btn-sm">
              Ver todos <ArrowRight size={14} />
            </Link>
          </div>

          {servicios.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2.5rem", color: "var(--gray-500)", fontSize: "0.9rem" }}>
              No tienes solicitudes ni servicios programados por el momento.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {servicios.slice(0, 5).map(s => {
                const famNombre = s.familiar?.usuario ? `${s.familiar.usuario.nombre} ${s.familiar.usuario.apellido}` : "Familiar";
                return (
                  <div key={s.id} style={{ background: "#f8fafc", padding: "1rem 1.25rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
                    <div>
                      <div style={{ fontWeight: "700", color: "var(--dark)" }}>{famNombre}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>
                        {s.fecha} a las {s.hora} hs ({s.duracion_horas || 2} hs) — <span style={{ fontWeight: "600", color: "var(--primary)" }}>${s.precio_total}</span>
                      </div>
                      <span className={`badge ${s.estado === "pendiente" ? "badge-warning" : s.estado === "aceptado" ? "badge-info" : s.estado === "finalizado" ? "badge-success" : "badge-neutral"}`} style={{ marginTop: "0.35rem" }}>
                        {s.estado}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      {s.estado === "pendiente" && (
                        <>
                          <button onClick={() => handleCambiarEstado(s.id, "aceptado")} className="btn btn-primary btn-sm">
                            <CheckCircle size={14} /> Aceptar
                          </button>
                          <button onClick={() => handleCambiarEstado(s.id, "rechazado")} className="btn btn-outline-danger btn-sm">
                            <XCircle size={14} /> Rechazar
                          </button>
                        </>
                      )}
                      {s.estado === "aceptado" && (
                        <button onClick={() => handleCambiarEstado(s.id, "finalizado")} className="btn btn-primary btn-sm">
                          Finalizar
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Accesos Rápidos y Últimas Reseñas */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          
          <div className="glass-card" style={{ padding: "1.5rem" }}>
            <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "1rem" }}>Accesos Directos</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <Link to="/asistente/perfil" className="btn btn-secondary btn-sm" style={{ justifyContent: "flex-start" }}>
                <UserCheck size={16} color="var(--primary)" /> Editar Perfil Profesional
              </Link>
              <Link to="/asistente/disponibilidad" className="btn btn-secondary btn-sm" style={{ justifyContent: "flex-start" }}>
                <Clock size={16} color="var(--secondary)" /> Configurar Horarios Semanales
              </Link>
              <Link to="/asistente/mensajes" className="btn btn-secondary btn-sm" style={{ justifyContent: "flex-start" }}>
                <MessageSquare size={16} color="#d97706" /> Chat con Familias
              </Link>
            </div>
          </div>

          <div className="glass-card" style={{ padding: "1.5rem" }}>
            <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <Star size={18} color="#f59e0b" /> Últimas Valoraciones
            </h4>
            {valoraciones.length === 0 ? (
              <p style={{ color: "var(--gray-400)", fontSize: "0.85rem" }}>Aún no has recibido valoraciones.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {valoraciones.slice(0, 3).map(v => (
                  <div key={v.id} style={{ background: "#f8fafc", padding: "0.75rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--gray-300)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: "700", marginBottom: "0.2rem" }}>
                      <span>{v.familiar?.usuario?.nombre || "Familiar"}</span>
                      <span>{'★'.repeat(v.puntuacion)}</span>
                    </div>
                    <p style={{ fontSize: "0.775rem", color: "var(--gray-700)", fontStyle: "italic" }}>
                      "{v.comentario || 'Excelente atención profesional.'}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
