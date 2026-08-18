import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

export const Contacto = () => {
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({ nombre: "", email: "", asunto: "", mensaje: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setForm({ nombre: "", email: "", asunto: "", mensaje: "" });
  };

  return (
    <div className="app-container" style={{ maxWidth: "860px" }}>
      
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.25rem", fontWeight: "800", marginBottom: "0.5rem" }}>Ponte en Contacto</h1>
        <p style={{ color: "var(--gray-500)", maxWidth: "600px", margin: "0 auto" }}>
          ¿Tienes consultas institucionales o requieres asistencia personalizada? Nuestro equipo está para ayudarte.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
        
        <div className="glass-card" style={{ padding: "1.75rem", textAlign: "center" }}>
          <div style={{ background: "var(--primary-light)", color: "var(--primary)", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem auto" }}>
            <Phone size={22} />
          </div>
          <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.25rem" }}>Teléfono Directo</h4>
          <p style={{ color: "var(--gray-700)", fontSize: "0.9rem", fontWeight: "600" }}>+54 3704 768538</p>
          <span style={{ fontSize: "0.75rem", color: "var(--gray-400)" }}>Lunes a Viernes 08:00 - 18:00</span>
        </div>

        <div className="glass-card" style={{ padding: "1.75rem", textAlign: "center" }}>
          <div style={{ background: "var(--secondary-light)", color: "var(--secondary)", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem auto" }}>
            <Mail size={22} />
          </div>
          <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.25rem" }}>Correo Electrónico</h4>
          <p style={{ color: "var(--gray-700)", fontSize: "0.9rem", fontWeight: "600" }}>contacto@asistenciasanitaria.com</p>
          <span style={{ fontSize: "0.75rem", color: "var(--gray-400)" }}>Respuesta en menos de 24 hs</span>
        </div>

        <div className="glass-card" style={{ padding: "1.75rem", textAlign: "center" }}>
          <div style={{ background: "#fef3c7", color: "#d97706", width: "48px", height: "48px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem auto" }}>
            <MapPin size={22} />
          </div>
          <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.25rem" }}>Sede Central</h4>
          <p style={{ color: "var(--gray-700)", fontSize: "0.9rem", fontWeight: "600" }}>Formosa, Argentina</p>
          <span style={{ fontSize: "0.75rem", color: "var(--gray-400)" }}>Atención regional</span>
        </div>

      </div>

      <div className="glass-card" style={{ padding: "2.5rem" }}>
        <h3 style={{ fontSize: "1.35rem", fontWeight: "800", marginBottom: "1.5rem" }}>Envíanos un Mensaje</h3>
        
        {enviado && (
          <div style={{ background: "var(--primary-light)", color: "var(--primary)", border: "1px solid var(--primary-border)", padding: "1rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem" }}>
            <CheckCircle2 size={20} />
            <span>¡Muchas gracias! Tu mensaje ha sido recibido. Nos comunicaremos contigo a la brevedad.</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Nombre Completo *</label>
              <input
                type="text"
                className="form-control"
                required
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Correo Electrónico *</label>
              <input
                type="email"
                className="form-control"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Asunto *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Consulta sobre cobertura en mi localidad"
              required
              value={form.asunto}
              onChange={(e) => setForm({ ...form, asunto: e.target.value })}
            />
          </div>

          <div className="form-group" style={{ marginBottom: "1.5rem" }}>
            <label className="form-label">Mensaje *</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Describe tu consulta..."
              required
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ padding: "0.8rem 2rem" }}>
            <Send size={18} /> Enviar Mensaje
          </button>
        </form>
      </div>

    </div>
  );
};
