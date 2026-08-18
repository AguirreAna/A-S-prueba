import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../services/api";
import {
  Calendar,
  Clock,
  MapPin,
  FileText,
  Star,
  MessageSquare,
  XCircle,
  X,
  CheckCircle2
} from "lucide-react";

export const MisServicios = () => {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState([]);
  const [filtro, setFiltro] = useState("todos");
  const [loading, setLoading] = useState(true);

  // Modal de Valoración
  const [modalOpen, setModalOpen] = useState(false);
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
  const [puntuacion, setPuntuacion] = useState(5);
  const [comentario, setComentario] = useState("");
  const [submittingRating, setSubmittingRating] = useState(false);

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
      console.error("Error al cargar solicitudes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelar = async (servicioId) => {
    if (!confirm("¿Deseas cancelar esta solicitud de servicio?")) return;
    try {
      const res = await api.put(`/api/servicios/${servicioId}/estado`, { estado: "cancelado" });
      if (res.success) {
        cargarServicios();
      }
    } catch (err) {
      alert(err.message || "Error al cancelar solicitud");
    }
  };

  const handleAbrirValoracion = (servicio) => {
    setServicioSeleccionado(servicio);
    setPuntuacion(5);
    setComentario("");
    setModalOpen(true);
  };

  const handleEnviarValoracion = async (e) => {
    e.preventDefault();
    if (!servicioSeleccionado) return;

    setSubmittingRating(true);
    try {
      const res = await api.post("/api/valoraciones", {
        servicio_id: servicioSeleccionado.id,
        puntuacion,
        comentario: comentario.trim()
      });

      if (res.success) {
        setModalOpen(false);
        cargarServicios();
      }
    } catch (err) {
      alert(err.message || "Error al enviar calificación");
    } finally {
      setSubmittingRating(false);
    }
  };

  const handleAbrirChat = async (asistenteUserId) => {
    if (!asistenteUserId) return;
    try {
      const res = await api.post("/api/chat/conversaciones", { otroUsuarioId: asistenteUserId });
      if (res.success && res.data) {
        navigate(`/familiar/mensajes?conv=${res.data.id}`);
      }
    } catch (err) {
      navigate("/familiar/mensajes");
    }
  };

  const serviciosFiltrados = servicios.filter(s => {
    if (filtro === "pendiente") return s.estado === "pendiente";
    if (filtro === "aceptado") return s.estado === "aceptado" || s.estado === "en_curso";
    if (filtro === "finalizado") return s.estado === "finalizado";
    return true;
  });

  return (
    <div className="app-container">
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Mis Solicitudes y Turnos</h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>Seguimiento del estado de los servicios solicitados para tu familiar</p>
        </div>
        <Link to="/familiar/asistentes" className="btn btn-primary btn-sm">
          Solicitar Nuevo Asistente
        </Link>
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
        >
          Pendientes ({servicios.filter(s => s.estado === "pendiente").length})
        </button>
        <button
          onClick={() => setFiltro("aceptado")}
          className={`btn btn-sm ${filtro === "aceptado" ? "btn-primary" : "btn-secondary"}`}
        >
          Confirmados ({servicios.filter(s => s.estado === "aceptado" || s.estado === "en_curso").length})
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
          <p style={{ color: "var(--gray-500)" }}>Cargando solicitudes...</p>
        </div>
      ) : serviciosFiltrados.length === 0 ? (
        <div className="glass-card" style={{ padding: "3rem", textAlign: "center", color: "var(--gray-500)" }}>
          No tienes solicitudes en esta sección. ¡Encuentra el asistente ideal en el directorio!
        </div>
      ) : (
        <div className="grid-cols-auto">
          {serviciosFiltrados.map(s => {
            const astNombre = s.asistente?.usuario ? `${s.asistente.usuario.nombre} ${s.asistente.usuario.apellido}` : "Asistente Sanitario";

            return (
              <div key={s.id} className="glass-card" style={{ padding: "1.75rem", display: "flex", flexDirection: "column" }}>
                
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <span className={`badge ${s.estado === "pendiente" ? "badge-warning" : s.estado === "aceptado" ? "badge-info" : s.estado === "finalizado" ? "badge-success" : "badge-danger"}`}>
                    {s.estado}
                  </span>
                  <span style={{ fontSize: "1.25rem", fontWeight: "800", color: "var(--primary)" }}>${s.precio_total}</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
                  <img
                    src={s.asistente?.foto || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=100&auto=format&fit=crop&q=80"}
                    alt={astNombre}
                    style={{ width: "48px", height: "48px", borderRadius: "50%", objectFit: "cover" }}
                  />
                  <div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.1rem" }}>{astNombre}</h3>
                    <span style={{ fontSize: "0.775rem", color: "var(--gray-500)" }}>{s.asistente?.descripcion || "Asistente Sanitario"}</span>
                  </div>
                </div>

                <div style={{ background: "#f8fafc", padding: "0.85rem 1rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)", fontSize: "0.85rem", display: "flex", flexDirection: "column", gap: "0.4rem", marginBottom: "1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <Calendar size={15} color="var(--primary)" /> <strong>Fecha:</strong> {s.fecha}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <Clock size={15} color="var(--primary)" /> <strong>Horario:</strong> {s.hora} hs ({s.duracion_horas || 2} hs)
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <MapPin size={15} color="var(--danger)" /> <strong>Lugar:</strong> {s.direccion}
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "0.4rem", marginTop: "0.2rem" }}>
                    <FileText size={15} color="var(--secondary)" /> <span>{s.descripcion}</span>
                  </div>
                </div>

                {s.valoracion ? (
                  <div style={{ background: "var(--warning-light)", border: "1px solid #fde68a", padding: "0.75rem", borderRadius: "var(--radius-md)", fontSize: "0.825rem", marginBottom: "1rem" }}>
                    <div style={{ fontWeight: "700", color: "#b45309", display: "flex", alignItems: "center", gap: "0.3rem", marginBottom: "0.2rem" }}>
                      <Star size={14} fill="#b45309" /> Tu Calificación: {'★'.repeat(s.valoracion.puntuacion)} ({s.valoracion.puntuacion}/5)
                    </div>
                    <p style={{ fontStyle: "italic", color: "#78350f" }}>"{s.valoracion.comentario || 'Sin comentario adicional'}"</p>
                  </div>
                ) : s.estado === "finalizado" && (
                  <div style={{ marginBottom: "1rem" }}>
                    <button
                      onClick={() => handleAbrirValoracion(s)}
                      className="btn btn-primary btn-sm"
                      style={{ width: "100%", background: "#f59e0b", borderColor: "#d97706" }}
                    >
                      <Star size={15} fill="#fff" /> Calificar este Servicio
                    </button>
                  </div>
                )}

                {/* Botones */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--gray-300)", paddingTop: "1rem", marginTop: "auto" }}>
                  <button
                    onClick={() => handleAbrirChat(s.asistente?.usuario_id)}
                    className="btn btn-secondary btn-sm"
                  >
                    <MessageSquare size={14} /> Mensaje
                  </button>

                  {s.estado === "pendiente" && (
                    <button
                      onClick={() => handleCancelar(s.id)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      <XCircle size={14} /> Cancelar
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Modal de Calificación con Estrellas */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-box" style={{ padding: "2rem" }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: "800", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Star size={22} color="#f59e0b" fill="#f59e0b" /> Calificar Atención
              </h3>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gray-400)" }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEnviarValoracion}>
              <p style={{ color: "var(--gray-700)", fontSize: "0.9rem", marginBottom: "1.5rem", textAlign: "center" }}>
                ¿Cómo valoras el servicio brindado por <strong>{servicioSeleccionado?.asistente?.usuario?.nombre}</strong>?
              </p>

              {/* Selector interactivo de estrellas */}
              <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", marginBottom: "1.5rem" }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={36}
                    className="star-interactive"
                    fill={star <= puntuacion ? "#f59e0b" : "none"}
                    color="#f59e0b"
                    onClick={() => setPuntuacion(star)}
                  />
                ))}
              </div>

              <div className="form-group" style={{ marginBottom: "2rem" }}>
                <label className="form-label">Comentario y experiencia (opcional):</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Puntualidad, trato humano, dedicación..."
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary">Cancelar</button>
                <button type="submit" disabled={submittingRating} className="btn btn-primary" style={{ padding: "0.75rem 1.75rem" }}>
                  {submittingRating ? "Guardando..." : "Guardar Calificación"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
