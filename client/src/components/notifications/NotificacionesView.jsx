import React, { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useSocket } from "../../context/SocketContext";
import { Bell, CheckCheck, Check, Calendar, Star, MessageSquare, Info } from "lucide-react";

export const NotificacionesView = ({ userRole = "asistente" }) => {
  const { setUnreadCount } = useSocket();
  const [notificaciones, setNotificaciones] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarNotificaciones();
  }, []);

  const cargarNotificaciones = async () => {
    try {
      const res = await api.get("/api/notificaciones");
      if (res.success && Array.isArray(res.data)) {
        setNotificaciones(res.data);
        if (typeof res.noLeidas === "number") {
          setUnreadCount(res.noLeidas);
        }
      }
    } catch (err) {
      console.error("Error al cargar notificaciones:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarcarLeida = async (id) => {
    try {
      const res = await api.put(`/api/notificaciones/${id}/leida`);
      if (res.success) {
        setNotificaciones(prev => prev.map(n => n.id === id ? { ...n, leida: true } : n));
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarcarTodas = async () => {
    try {
      const res = await api.put("/api/notificaciones/marcar-todas");
      if (res.success) {
        setNotificaciones(prev => prev.map(n => ({ ...n, leida: true })));
        setUnreadCount(0);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (tipo) => {
    switch (tipo) {
      case "solicitud":
      case "aceptado":
        return <Calendar size={20} color="var(--primary)" />;
      case "valoracion":
        return <Star size={20} color="#f59e0b" />;
      case "mensaje":
        return <MessageSquare size={20} color="var(--secondary)" />;
      default:
        return <Info size={20} color="var(--gray-500)" />;
    }
  };

  return (
    <div className="app-container" style={{ maxWidth: "780px" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Centro de Notificaciones</h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Novedades sobre solicitudes, turnos y mensajes</p>
        </div>

        <button onClick={handleMarcarTodas} className="btn btn-secondary btn-sm">
          <CheckCheck size={16} /> Marcar todas leídas
        </button>
      </div>

      <div className="glass-card" style={{ padding: "2rem" }}>
        {loading ? (
          <p style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)" }}>Cargando notificaciones...</p>
        ) : notificaciones.length === 0 ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "var(--gray-400)" }}>
            <Bell size={40} style={{ margin: "0 auto 1rem auto", opacity: 0.5 }} />
            <p>No tienes notificaciones por el momento.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            {notificaciones.map(n => (
              <div
                key={n.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "1rem 1.25rem",
                  borderRadius: "var(--radius-md)",
                  background: n.leida ? "#ffffff" : "var(--primary-light)",
                  border: `1px solid ${n.leida ? "var(--gray-300)" : "var(--primary-border)"}`,
                  borderLeft: n.leida ? "1px solid var(--gray-300)" : "4px solid var(--primary)",
                  gap: "1rem"
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem" }}>
                  <div style={{ padding: "0.4rem", background: "#ffffff", borderRadius: "10px", border: "1px solid var(--gray-200)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {getIcon(n.tipo)}
                  </div>
                  <div>
                    <h4 style={{ fontSize: "0.95rem", fontWeight: "700", marginBottom: "0.15rem", color: "var(--dark)" }}>
                      {n.titulo}
                    </h4>
                    <p style={{ fontSize: "0.85rem", color: "var(--gray-700)", marginBottom: "0.3rem" }}>{n.mensaje}</p>
                    <span style={{ fontSize: "0.725rem", color: "var(--gray-400)" }}>
                      {new Date(n.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div>
                  {!n.leida ? (
                    <button
                      onClick={() => handleMarcarLeida(n.id)}
                      className="btn btn-outline-primary btn-sm"
                      title="Marcar como leída"
                    >
                      <Check size={14} />
                    </button>
                  ) : (
                    <span style={{ fontSize: "0.75rem", color: "var(--gray-400)", fontWeight: "600" }}>Leída</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
