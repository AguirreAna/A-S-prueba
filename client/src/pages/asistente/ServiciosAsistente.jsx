import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import {
  Calendar,
  Clock,
  MapPin,
  FileText,
  CheckCircle,
  XCircle,
  MessageSquare,
  Star,
  CheckCheck,
  AlertCircle
} from "lucide-react";

export const ServiciosAsistente = () => {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState([]);
  const [filtro, setFiltro] = useState("todos");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    cargarServicios();
  }, []);

  const cargarServicios = async () => {
    try {
      const res = await api.get("/api/servicios");
      if (res.success && Array.isArray(res.data)) {
        setServicios(res.data);
      }
    } catch (err) {
      console.error("Error al cargar servicios:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCambiarEstado = async (servicioId, nuevoEstado) => {
    setActionLoading(servicioId);
    try {
      const res = await api.put(`/api/servicios/${servicioId}/estado`, { estado: nuevoEstado });
      if (res.success) {
        cargarServicios();
      }
    } catch (err) {
      alert(err.message || "Error al actualizar estado");
    } finally {
      setActionLoading(null);
    }
  };

  const handleAbrirChat = async (familiarUserId) => {
    if (!familiarUserId) return;
    try {
      const res = await api.post("/api/chat/conversaciones", { otroUsuarioId: familiarUserId });
      if (res.success && res.data) {
        navigate(`/asistente/mensajes?conv=${res.data.id}`);
      }
    } catch (err) {
      navigate("/asistente/mensajes");
    }
  };

  const serviciosFiltrados = servicios.filter(s => {
    if (filtro === "pendiente") return s.estado === "pendiente";
    if (filtro === "aceptado") return s.estado === "aceptado" || s.estado === "en_curso";
    if (filtro === "finalizado") return s.estado === "finalizado";
    if (filtro === "rechazado") return s.estado === "rechazado" || s.estado === "cancelado";
    return true;
  });

  return (
    <div className="app-container">
      
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Bandeja de Solicitudes y Servicios</h1>
        <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>Gestiona los turnos solicitados por las familias y finaliza las asistencias prestadas</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "2rem" }}>
        <button
          onClick={() => setFiltro("todos")}
          className={`btn btn-sm ${filtro === "todos" ? "btn-primary" : "btn-secondary"}`}
        >
          Todos ({servicios.length})
        </button>
        <button
          onClick={() => setFiltro("pendiente")}
          className={`btn btn-sm ${filtro === "pendiente" ? "btn-primary" : "btn-secondary"}`}
          style={{ borderColor: "#f59e0b" }}
        >
          Pendientes ({servicios.filter(s => s.estado === "pendiente").length})
        </button>
        <button
          onClick={() => setFiltro("aceptado")}
          className={`btn btn-sm ${filtro === "aceptado" ? "btn-primary" : "btn-secondary"}`}
        >
          Aceptados / En Curso ({servicios.filter(s => s.estado === "aceptado" || s.estado === "en_curso").length})
        </button>
        <button
          onClick={() => setFiltro("finalizado")}
          className={`btn btn-sm ${filtro === "finalizado" ? "btn-primary" : "btn-secondary"}`}
        >
          Finalizados ({servicios.filter(s => s.estado === "finalizado").length})
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem" }}>
          <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
          <p style={{ color: "var(--gray-500)" }}>Cargando servicios...</p>
        </div>
      ) : serviciosFiltrados.length === 0 ? (
        <div className="glass-card" style={{ padding: "3rem", textAlign: "center", color: "var(--gray-500)" }}>
          No se encontraron servicios en esta sección.
        </div>
      ) : (
        <div className="grid-cols-auto">
          {serviciosFiltrados.map(s => {
            const famNombre = s.familiar?.usuario ? `${s.familiar.usuario.nombre} ${s.familiar.usuario.apellido}` : "Familiar";
            const isLoadingThis = actionLoading === s.id;

            return (
              <div key={s.id} className="glass-card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column" }}>
                
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <span className={`badge ${s.estado === "pendiente" ? "badge-warning" : s.estado === "aceptado" ? "badge-info" : s.estado === "finalizado" ? "badge-success" : "badge-danger"}`}>
                    {s.estado}
                  </span>
                  <span style={{ fontSize: "1.25rem", fontWeight: "800", color: "var(--primary)" }}>${s.precio_total}</span>
                </div>

                <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "0.5rem" }}>{famNombre}</h3>
                
                <div style={{ background: "#f8fafc", padding: "0.85rem 1rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <Calendar size={15} color="var(--primary)" /> <strong>Fecha:</strong> {s.fecha}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <Clock size={15} color="var(--primary)" /> <strong>Hora:</strong> {s.hora} hs ({s.duracion_horas || 2} hs)
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <MapPin size={15} color="var(--danger)" /> <strong>Dirección:</strong> {s.direccion || "Domicilio indicado"}
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "0.4rem", marginTop: "0.2rem" }}>
                    <FileText size={15} color="var(--secondary)" /> <span>{s.descripcion}</span>
                  </div>
                </div>

                {s.valoracion && (
                  <div style={{ background: "var(--warning-light)", border: "1px solid #fde68a", padding: "0.75rem", borderRadius: "var(--radius-md)", fontSize: "0.825rem", marginBottom: "1rem" }}>
                    <div style={{ fontWeight: "700", color: "#b45309", display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
                      <Star size={14} fill="#b45309" /> Valoración del Familiar: {'★'.repeat(s.valoracion.puntuacion)} ({s.valoracion.puntuacion}/5)
                    </div>
                    <p style={{ fontStyle: "italic", color: "#78350f" }}>"{s.valoracion.comentario || 'Sin comentario'}"</p>
                  </div>
                )}

                {/* Botones de Acción */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--gray-300)", paddingTop: "1rem", marginTop: "auto" }}>
                  <button
                    onClick={() => handleAbrirChat(s.familiar?.usuario_id)}
                    className="btn btn-secondary btn-sm"
                    title="Chatear con el familiar"
                  >
                    <MessageSquare size={14} /> Chat
                  </button>

                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    {s.estado === "pendiente" && (
                      <>
                        <button
                          onClick={() => handleCambiarEstado(s.id, "aceptado")}
                          disabled={isLoadingThis}
                          className="btn btn-primary btn-sm"
                        >
                          <CheckCircle size={14} /> Aceptar
                        </button>
                        <button
                          onClick={() => handleCambiarEstado(s.id, "rechazado")}
                          disabled={isLoadingThis}
                          className="btn btn-outline-danger btn-sm"
                        >
                          <XCircle size={14} /> Rechazar
                        </button>
                      </>
                    )}

                    {s.estado === "aceptado" && (
                      <button
                        onClick={() => handleCambiarEstado(s.id, "finalizado")}
                        disabled={isLoadingThis}
                        className="btn btn-primary btn-sm"
                      >
                        <CheckCheck size={14} /> Marcar Finalizado
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
