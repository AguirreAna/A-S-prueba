import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSocket } from "../../context/SocketContext";
import { api } from "../../services/api";
import {
  Send,
  Paperclip,
  Mic,
  MapPin,
  Trash2,
  Image as ImageIcon,
  MessageSquare,
  Search,
  CheckCheck,
  Ban
} from "lucide-react";

export const ChatLayout = ({ userRole = "asistente" }) => {
  const { user } = useAuth();
  const { socket } = useSocket();
  const [searchParams] = useSearchParams();

  const [conversaciones, setConversaciones] = useState([]);
  const [conversacionActiva, setConversacionActiva] = useState(null);
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  
  const fileInputRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    cargarConversaciones();
  }, []);

  useEffect(() => {
    const convParam = searchParams.get("conv");
    if (convParam && conversaciones.length > 0) {
      const conv = conversaciones.find(c => c.id === parseInt(convParam, 10));
      if (conv) {
        seleccionarConversacion(conv);
      }
    }
  }, [searchParams, conversaciones]);

  useEffect(() => {
    if (socket) {
      const handleReceive = (msg) => {
        if (conversacionActiva && msg.conversacion_id === conversacionActiva.id) {
          setMensajes(prev => [...prev, msg]);
        }
        cargarConversaciones();
      };

      const handleDeleted = ({ mensajeId, conversacionId }) => {
        if (conversacionActiva && conversacionId === conversacionActiva.id) {
          setMensajes(prev => prev.map(m => m.id === mensajeId ? { ...m, eliminado: true } : m));
        }
      };

      socket.on("receive_message", handleReceive);
      socket.on("message_deleted", handleDeleted);

      return () => {
        socket.off("receive_message", handleReceive);
        socket.off("message_deleted", handleDeleted);
      };
    }
  }, [socket, conversacionActiva]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensajes]);

  const cargarConversaciones = async () => {
    try {
      const res = await api.get("/api/chat/conversaciones");
      if (res.success && Array.isArray(res.data)) {
        setConversaciones(res.data);
      }
    } catch (err) {
      console.error("Error al cargar conversaciones:", err);
    } finally {
      setLoadingChats(false);
    }
  };

  const seleccionarConversacion = async (conv) => {
    setConversacionActiva(conv);
    setLoadingMsgs(true);

    if (socket) {
      socket.emit("join_chat", { conversacionId: conv.id });
    }

    try {
      const res = await api.get(`/api/chat/conversaciones/${conv.id}/mensajes`);
      if (res.success && Array.isArray(res.data)) {
        setMensajes(res.data);
      }
    } catch (err) {
      console.error("Error al cargar mensajes:", err);
    } finally {
      setLoadingMsgs(false);
    }
  };

  const handleEnviarTexto = async (e) => {
    e.preventDefault();
    if (!conversacionActiva || !texto.trim()) return;

    const textoAEnviar = texto.trim();
    setTexto("");

    try {
      const res = await api.post("/api/chat/mensajes", {
        conversacion_id: conversacionActiva.id,
        tipo: "TEXT",
        contenido: textoAEnviar
      });

      if (res.success && res.data) {
        setMensajes(prev => [...prev, res.data]);
        cargarConversaciones();
      }
    } catch (err) {
      alert("Error al enviar mensaje");
    }
  };

  const handleSubirArchivo = async (e) => {
    if (!e.target.files || !e.target.files[0] || !conversacionActiva) return;

    const formData = new FormData();
    formData.append("archivo", e.target.files[0]);

    try {
      const resUpload = await api.request("/api/chat/subir-archivo", {
        method: "POST",
        body: formData
      });

      if (resUpload.success && resUpload.data) {
        const fileData = resUpload.data;
        const tipo = fileData.tipo.startsWith("image") ? "IMAGE" : "DOCUMENT";

        const resMsg = await api.post("/api/chat/mensajes", {
          conversacion_id: conversacionActiva.id,
          tipo,
          archivo: fileData
        });

        if (resMsg.success && resMsg.data) {
          setMensajes(prev => [...prev, resMsg.data]);
        }
      }
    } catch (err) {
      alert("Error al adjuntar archivo");
    } finally {
      e.target.value = "";
    }
  };

  const handleSimularAudio = async () => {
    if (!conversacionActiva) return;
    if (!confirm("¿Deseas enviar una nota de voz demostrativa?")) return;

    try {
      const resMsg = await api.post("/api/chat/mensajes", {
        conversacion_id: conversacionActiva.id,
        tipo: "AUDIO",
        archivo: {
          url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
          nombre: "audio_nota.mp3",
          tipo: "audio/mp3",
          tamano: 102400
        }
      });

      if (resMsg.success && resMsg.data) {
        setMensajes(prev => [...prev, resMsg.data]);
      }
    } catch (err) {
      alert("Error al enviar nota de voz");
    }
  };

  const handleCompartirUbicacion = () => {
    if (!conversacionActiva) return;

    if (!navigator.geolocation) {
      alert("Tu navegador no soporta geolocalización");
      return;
    }

    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;

      try {
        const res = await api.post("/api/chat/mensajes", {
          conversacion_id: conversacionActiva.id,
          tipo: "LOCATION",
          ubicacion: {
            lat,
            lng,
            direccion: `Ubicación compartida (${lat.toFixed(4)}, ${lng.toFixed(4)})`
          }
        });

        if (res.success && res.data) {
          setMensajes(prev => [...prev, res.data]);
        }
      } catch (err) {
        alert("Error al compartir ubicación");
      }
    }, () => {
      // Fallback
      api.post("/api/chat/mensajes", {
        conversacion_id: conversacionActiva.id,
        tipo: "LOCATION",
        ubicacion: {
          lat: -26.1852,
          lng: -58.1754,
          direccion: "Av. 25 de Mayo 1240, Formosa"
        }
      }).then(res => {
        if (res.success && res.data) {
          setMensajes(prev => [...prev, res.data]);
        }
      });
    });
  };

  const handleEliminarMensaje = async (msgId) => {
    if (!confirm("¿Deseas eliminar este mensaje para todos?")) return;

    try {
      const res = await api.delete(`/api/chat/mensajes/${msgId}`);
      if (res.success) {
        setMensajes(prev => prev.map(m => m.id === msgId ? { ...m, eliminado: true } : m));
      }
    } catch (err) {
      alert(err.message || "Error al eliminar mensaje");
    }
  };

  const getContactoNombre = (conv) => {
    if (userRole === "asistente") {
      return conv.familiarUsuario ? `${conv.familiarUsuario.nombre} ${conv.familiarUsuario.apellido}` : "Familiar";
    }
    return conv.asistenteUsuario ? `${conv.asistenteUsuario.nombre} ${conv.asistenteUsuario.apellido}` : "Asistente Sanitario";
  };

  const getContactoFoto = (conv) => {
    if (userRole === "asistente") {
      return conv.familiarUsuario?.familiar?.foto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80";
    }
    return conv.asistenteUsuario?.asistente?.foto || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=100&auto=format&fit=crop&q=80";
  };

  const conversacionesFiltradas = conversaciones.filter(c =>
    getContactoNombre(c).toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="app-container">
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "1.5rem", height: "640px" }}>
        
        {/* Panel Izquierdo: Lista de Chats */}
        <div className="glass-card" style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
          
          <div style={{ padding: "1.25rem", borderBottom: "1px solid var(--gray-300)" }}>
            <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "0.75rem" }}>Mensajería Privada</h3>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                className="form-control"
                style={{ paddingLeft: "2.25rem", fontSize: "0.85rem" }}
                placeholder="Buscar conversación..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
              />
              <Search size={16} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)" }} />
            </div>
          </div>

          <div style={{ flex: 1, overflowY: "auto" }}>
            {loadingChats ? (
              <p style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)", fontSize: "0.85rem" }}>Cargando chats...</p>
            ) : conversacionesFiltradas.length === 0 ? (
              <p style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)", fontSize: "0.85rem" }}>No hay conversaciones iniciadas.</p>
            ) : (
              conversacionesFiltradas.map(c => {
                const activo = conversacionActiva?.id === c.id;
                const nombre = getContactoNombre(c);
                const foto = getContactoFoto(c);

                return (
                  <div
                    key={c.id}
                    onClick={() => seleccionarConversacion(c)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "1rem 1.25rem",
                      cursor: "pointer",
                      borderBottom: "1px solid var(--gray-200)",
                      background: activo ? "var(--primary-light)" : "transparent",
                      borderLeft: activo ? "4px solid var(--primary)" : "4px solid transparent",
                      transition: "all 0.15s ease"
                    }}
                  >
                    <img
                      src={foto}
                      alt={nombre}
                      style={{ width: "42px", height: "42px", borderRadius: "50%", objectFit: "cover" }}
                    />
                    <div style={{ flex: 1, overflow: "hidden" }}>
                      <div style={{ fontWeight: "700", fontSize: "0.9rem", color: "var(--dark)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {nombre}
                      </div>
                      <div style={{ fontSize: "0.775rem", color: "var(--gray-500)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {c.ultimo_mensaje || "Conversación iniciada"}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Panel Derecho: Ventana de Chat */}
        {conversacionActiva ? (
          <div className="chat-window-container">
            
            {/* Header del Chat Activo */}
            <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid var(--gray-300)", display: "flex", alignItems: "center", gap: "0.75rem", background: "#fff" }}>
              <img
                src={getContactoFoto(conversacionActiva)}
                alt="Contacto"
                style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover" }}
              />
              <div>
                <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.1rem" }}>
                  {getContactoNombre(conversacionActiva)}
                </h4>
                <span style={{ fontSize: "0.725rem", color: "var(--primary)", display: "flex", alignItems: "center", gap: "0.3rem" }}>
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--primary)" }} /> En línea
                </span>
              </div>
            </div>

            {/* Mensajes */}
            <div className="chat-messages-area">
              {loadingMsgs ? (
                <p style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)" }}>Cargando mensajes...</p>
              ) : mensajes.length === 0 ? (
                <p style={{ textAlign: "center", padding: "2rem", color: "var(--gray-400)", fontSize: "0.85rem" }}>
                  No hay mensajes aún. ¡Escribe un mensaje para coordinar los cuidados!
                </p>
              ) : (
                mensajes.map(m => {
                  const esMio = m.emisor_id === user?.id;

                  return (
                    <div
                      key={m.id}
                      className={`chat-bubble ${esMio ? "chat-bubble-me" : "chat-bubble-other"}`}
                    >
                      {m.eliminado ? (
                        <div style={{ fontStyle: "italic", opacity: 0.75, display: "flex", alignItems: "center", gap: "0.35rem" }}>
                          <Ban size={14} /> Este mensaje fue eliminado
                        </div>
                      ) : (
                        <>
                          {m.tipo === "TEXT" && <div>{m.contenido}</div>}

                          {m.tipo === "IMAGE" && (
                            <div>
                              {m.contenido && <p style={{ marginBottom: "0.4rem" }}>{m.contenido}</p>}
                              <img
                                src={m.archivo_url}
                                alt="Foto adjunta"
                                style={{ maxWidth: "100%", maxHeight: "240px", borderRadius: "var(--radius-sm)", objectFit: "cover" }}
                              />
                            </div>
                          )}

                          {m.tipo === "AUDIO" && (
                            <div>
                              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.3rem", fontWeight: "600", fontSize: "0.85rem" }}>
                                <Mic size={16} /> Nota de voz
                              </div>
                              <audio controls src={m.archivo_url} style={{ maxWidth: "240px" }} />
                            </div>
                          )}

                          {m.tipo === "LOCATION" && (
                            <div>
                              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.3rem", fontWeight: "600", fontSize: "0.85rem" }}>
                                <MapPin size={16} /> Ubicación Compartida
                              </div>
                              <p style={{ fontSize: "0.8rem", marginBottom: "0.5rem" }}>{m.ubicacion_direccion || "Coordenadas del paciente"}</p>
                              <a
                                href={`https://www.google.com/maps?q=${m.ubicacion_lat},${m.ubicacion_lng}`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn btn-secondary btn-sm"
                                style={{ fontSize: "0.75rem", padding: "0.3rem 0.6rem" }}
                              >
                                Abrir en Google Maps
                              </a>
                            </div>
                          )}

                          <div className="chat-meta">
                            <span>{m.createdAt ? new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "Ahora"}</span>
                            {esMio && (
                              <button
                                onClick={() => handleEliminarMensaje(m.id)}
                                style={{ background: "none", border: "none", cursor: "pointer", color: "inherit", opacity: 0.7, padding: 0 }}
                                title="Eliminar mensaje"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleEnviarTexto}
              style={{ padding: "0.85rem 1.25rem", background: "#fff", borderTop: "1px solid var(--gray-300)", display: "flex", alignItems: "center", gap: "0.6rem" }}
            >
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept="image/*,.pdf,.doc,.docx"
                onChange={handleSubirArchivo}
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn btn-secondary btn-sm"
                title="Adjuntar foto o estudio médico"
              >
                <Paperclip size={18} />
              </button>

              <button
                type="button"
                onClick={handleSimularAudio}
                className="btn btn-secondary btn-sm"
                title="Enviar nota de voz"
              >
                <Mic size={18} color="var(--danger)" />
              </button>

              <button
                type="button"
                onClick={handleCompartirUbicacion}
                className="btn btn-secondary btn-sm"
                title="Compartir ubicación"
              >
                <MapPin size={18} color="var(--secondary)" />
              </button>

              <input
                type="text"
                className="form-control"
                placeholder="Escribe un mensaje aquí..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
              />

              <button type="submit" className="btn btn-primary" style={{ padding: "0.6rem 1.25rem" }}>
                <Send size={18} />
              </button>
            </form>

          </div>
        ) : (
          <div className="glass-card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "3rem" }}>
            <div style={{ background: "var(--gray-200)", width: "64px", height: "64px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
              <MessageSquare size={32} color="var(--gray-400)" />
            </div>
            <h3 style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "0.5rem" }}>Bandeja de Mensajes</h3>
            <p style={{ color: "var(--gray-500)", maxWidth: "380px", fontSize: "0.9rem" }}>
              Selecciona una conversación de la izquierda para comenzar a chatear en tiempo real.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};
