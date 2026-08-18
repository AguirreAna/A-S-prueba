import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import {
  Star,
  Clock,
  Briefcase,
  DollarSign,
  Calendar,
  MessageSquare,
  FileText,
  ShieldCheck,
  ArrowLeft,
  CheckCircle,
  X
} from "lucide-react";

const DIAS_NOMBRES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export const AsistenteDetalle = () => {
  const { id } = useParams();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [asistente, setAsistente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  // Formulario de Solicitud
  const [fecha, setFecha] = useState(new Date().toISOString().split("T")[0]);
  const [hora, setHora] = useState("09:00");
  const [duracionHoras, setDuracionHoras] = useState(4);
  const [direccion, setDireccion] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    cargarDetalle();
  }, [id]);

  const cargarDetalle = async () => {
    try {
      const res = await api.get(`/api/asistentes/${id}`);
      if (res.success && res.data) {
        setAsistente(res.data);
      }
    } catch (err) {
      console.error("Error al cargar detalle:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleAbrirChat = async () => {
    if (!isLoggedIn) {
      navigate(`/login?redirect=/familiar/asistentes/${id}`);
      return;
    }

    try {
      const res = await api.post("/api/chat/conversaciones", { asistenteId: asistente.id });
      if (res.success && res.data) {
        navigate(`/familiar/mensajes?conv=${res.data.id}`);
      }
    } catch (err) {
      navigate("/familiar/mensajes");
    }
  };

  const handleEnviarSolicitud = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      navigate(`/login?redirect=/familiar/asistentes/${id}`);
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/api/servicios", {
        asistente_id: asistente.id,
        fecha,
        hora,
        duracion_horas: duracionHoras,
        direccion: direccion.trim(),
        descripcion: descripcion.trim()
      });

      if (res.success) {
        setModalOpen(false);
        navigate("/familiar/servicios");
      }
    } catch (err) {
      alert(err.message || "Error al enviar solicitud");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="app-container" style={{ textAlign: "center", padding: "4rem" }}>
        <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
        <p style={{ color: "var(--gray-500)" }}>Cargando perfil del asistente...</p>
      </div>
    );
  }

  if (!asistente) {
    return (
      <div className="app-container" style={{ textAlign: "center", padding: "4rem" }}>
        <h3>Asistente no encontrado</h3>
        <Link to="/familiar/asistentes" className="btn btn-primary btn-sm" style={{ marginTop: "1rem" }}>
          Volver al directorio
        </Link>
      </div>
    );
  }

  const nombreCompleto = asistente.usuario ? `${asistente.usuario.nombre} ${asistente.usuario.apellido}` : "Asistente Sanitario";
  const totalEstimado = (parseFloat(asistente.tarifa_hora) || 15) * duracionHoras;

  return (
    <div className="app-container">
      
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/familiar/asistentes" className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Volver al Directorio
        </Link>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2rem" }}>
        
        {/* Columna Principal: Datos del Asistente */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          
          {/* Card Cabecera */}
          <div className="glass-card" style={{ padding: "2.5rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1.75rem", marginBottom: "1.75rem" }}>
              <img
                src={asistente.foto || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=200&auto=format&fit=crop&q=80"}
                alt={nombreCompleto}
                style={{ width: "96px", height: "96px", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--primary-border)" }}
              />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                  <h1 style={{ fontSize: "1.65rem", fontWeight: "800" }}>{nombreCompleto}</h1>
                  <span className={`badge ${asistente.disponible ? "badge-success" : "badge-neutral"}`}>
                    {asistente.disponible ? "Disponible" : "No disponible"}
                  </span>
                </div>
                <p style={{ color: "var(--gray-500)", fontSize: "1rem", marginBottom: "0.5rem" }}>
                  {asistente.descripcion || "Asistente Sanitario Profesional"}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                  <span className="badge badge-warning" style={{ fontSize: "0.85rem", padding: "0.4rem 0.8rem" }}>
                    <Star size={14} fill="#f59e0b" /> {asistente.valoracion_promedio || "5.0"} ({asistente.total_valoraciones || 0} reseñas)
                  </span>
                  <span style={{ fontSize: "0.875rem", color: "var(--gray-700)" }}>
                    <Briefcase size={16} style={{ display: "inline", verticalAlign: "middle" }} /> {asistente.anios_experiencia || 0} años de experiencia
                  </span>
                </div>
              </div>
            </div>

            {/* Especialidades */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.6rem" }}>Especialidades</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {(asistente.especializaciones || []).map(e => (
                  <span key={e.id} className="badge badge-neutral" style={{ padding: "0.4rem 0.85rem", fontSize: "0.825rem" }}>
                    {e.nombre}
                  </span>
                ))}
              </div>
            </div>

            {/* Biografía */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.4rem" }}>Presentación</h3>
              <p style={{ color: "var(--gray-700)", fontSize: "0.925rem", lineHeight: "1.6" }}>
                {asistente.biografia || "Sin información provista."}
              </p>
            </div>

            {/* Servicios y Trayectoria */}
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.4rem" }}>Servicios que Presta</h3>
              <p style={{ color: "var(--gray-700)", fontSize: "0.925rem" }}>
                {asistente.servicios_ofrecidos || "Atención integral y cuidados personalizados."}
              </p>
            </div>

            {asistente.cv && (
              <div>
                <a href={asistente.cv} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                  <FileText size={16} color="var(--primary)" /> Ver Currículum Vitae (PDF)
                </a>
              </div>
            )}
          </div>

          {/* Horarios Habituales */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Clock size={20} color="var(--primary)" /> Horarios Habituales de Atención
            </h3>

            {asistente.disponibilidades && asistente.disponibilidades.length > 0 ? (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.75rem" }}>
                {asistente.disponibilidades.map(h => (
                  <div key={h.id} style={{ background: "#f8fafc", padding: "0.75rem 1rem", borderRadius: "var(--radius-sm)", border: "1px solid var(--gray-300)" }}>
                    <span style={{ fontWeight: "700", fontSize: "0.85rem", display: "block" }}>{DIAS_NOMBRES[h.dia_semana] || "Día"}</span>
                    <span style={{ fontSize: "0.775rem", color: "var(--gray-500)" }}>{h.hora_inicio} a {h.hora_fin} hs</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--gray-500)", fontSize: "0.85rem" }}>Consultar disponibilidad horaria directamente por mensaje.</p>
            )}
          </div>

          {/* Reseñas */}
          <div className="glass-card" style={{ padding: "2rem" }}>
            <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "1.25rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Star size={20} color="#f59e0b" /> Opiniones de Familias
            </h3>

            {asistente.valoraciones && asistente.valoraciones.length > 0 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {asistente.valoraciones.map(v => (
                  <div key={v.id} style={{ background: "#f8fafc", padding: "1rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
                      <span style={{ fontWeight: "700", fontSize: "0.9rem" }}>{v.familiar?.usuario?.nombre || "Familiar"}</span>
                      <span style={{ color: "#f59e0b", fontSize: "0.85rem" }}>{'★'.repeat(v.puntuacion)}</span>
                    </div>
                    <p style={{ fontSize: "0.85rem", color: "var(--gray-700)", fontStyle: "italic" }}>
                      "{v.comentario || 'Servicio prestado con excelencia.'}"
                    </p>
                    <span style={{ fontSize: "0.725rem", color: "var(--gray-400)", display: "block", marginTop: "0.4rem" }}>
                      {new Date(v.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "var(--gray-500)", fontSize: "0.85rem" }}>Este profesional aún no tiene opiniones públicas registradas.</p>
            )}
          </div>

        </div>

        {/* Columna Lateral: Tarjeta de Contratación */}
        <div>
          <div className="glass-card" style={{ padding: "2rem", position: "sticky", top: "90px" }}>
            
            <div style={{ textAlign: "center", borderBottom: "1px solid var(--gray-300)", paddingBottom: "1.5rem", marginBottom: "1.5rem" }}>
              <span style={{ fontSize: "0.8rem", color: "var(--gray-500)", display: "block" }}>Tarifa profesional</span>
              <span style={{ fontSize: "2.25rem", fontWeight: "800", color: "var(--primary)" }}>${asistente.tarifa_hora || 15}</span>
              <span style={{ fontSize: "0.85rem", color: "var(--gray-500)" }}> / hora</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <button
                onClick={() => {
                  if (!isLoggedIn) {
                    navigate(`/login?redirect=/familiar/asistentes/${id}`);
                  } else {
                    setModalOpen(true);
                  }
                }}
                className="btn btn-primary btn-lg"
                style={{ width: "100%" }}
              >
                <Calendar size={18} /> Solicitar Asistencia
              </button>

              <button
                onClick={handleAbrirChat}
                className="btn btn-secondary btn-lg"
                style={{ width: "100%" }}
              >
                <MessageSquare size={18} color="var(--primary)" /> Enviar Mensaje
              </button>
            </div>

            <div style={{ borderTop: "1px solid var(--gray-300)", marginTop: "1.5rem", paddingTop: "1.25rem", fontSize: "0.8rem", color: "var(--gray-500)", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <ShieldCheck size={16} color="var(--primary)" /> Perfil y antecedentes revisados
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Clock size={16} color="var(--secondary)" /> Coordinación rápida de turnos
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Modal para Solicitar Servicio */}
      {modalOpen && (
        <div className="modal-overlay">
          <div className="modal-content-box" style={{ padding: "2rem" }}>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: "800" }}>Solicitar Turno de Asistencia</h3>
              <button onClick={() => setModalOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gray-400)" }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEnviarSolicitud}>
              
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label className="form-label">Fecha del Servicio *</label>
                  <input
                    type="date"
                    className="form-control"
                    min={new Date().toISOString().split("T")[0]}
                    required
                    value={fecha}
                    onChange={(e) => setFecha(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Hora de Inicio *</label>
                  <input
                    type="time"
                    className="form-control"
                    required
                    value={hora}
                    onChange={(e) => setHora(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="form-group">
                  <label className="form-label">Duración Estimada</label>
                  <select
                    className="form-select"
                    value={duracionHoras}
                    onChange={(e) => setDuracionHoras(parseInt(e.target.value, 10))}
                  >
                    <option value={2}>2 horas</option>
                    <option value={3}>3 horas</option>
                    <option value={4}>4 horas (Medio turno)</option>
                    <option value={6}>6 horas</option>
                    <option value={8}>8 horas (Turno completo)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Total Estimado</label>
                  <div className="form-control" style={{ background: "#f8fafc", fontWeight: "800", color: "var(--primary)", fontSize: "1.1rem" }}>
                    ${totalEstimado.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Dirección del Domicilio *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ej. Av. 25 de Mayo 1240, Formosa"
                  required
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                />
              </div>

              <div className="form-group" style={{ marginBottom: "2rem" }}>
                <label className="form-label">Descripción de Cuidados y Tareas Requeridas *</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Movilidad reducida, medicación a suministrar, control de signos..."
                  required
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
                <button type="button" onClick={() => setModalOpen(false)} className="btn btn-secondary">Cancelar</button>
                <button type="submit" disabled={submitting} className="btn btn-primary" style={{ padding: "0.75rem 1.75rem" }}>
                  {submitting ? "Enviando solicitud..." : "Confirmar Solicitud"}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
