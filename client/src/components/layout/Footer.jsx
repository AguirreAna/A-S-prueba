import React from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer style={{ background: "var(--dark)", color: "#94a3b8", padding: "3.5rem 0 2rem 0", marginTop: "auto" }}>
      <div className="app-container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}>
          
          {/* Columna 1: Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#fff", marginBottom: "1rem" }}>
              <div style={{ background: "var(--primary)", width: "36px", height: "36px", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <HeartPulse size={20} color="#fff" />
              </div>
              <span style={{ fontWeight: "700", fontSize: "1.1rem" }}>Asistencia Sanitaria</span>
            </div>
            <p style={{ fontSize: "0.875rem", lineHeight: "1.6" }}>
              Plataforma tecnológica diseñada para brindar tranquilidad a las familias y conectar con profesionales de la salud capacitados para el cuidado de adultos mayores.
            </p>
          </div>

          {/* Columna 2: Enlaces */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "1rem", fontWeight: "700", marginBottom: "1rem" }}>Navegación</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.875rem" }}>
              <li><Link to="/" style={{ color: "#94a3b8", textDecoration: "none" }}>Inicio</Link></li>
              <li><Link to="/informacion" style={{ color: "#94a3b8", textDecoration: "none" }}>Información & Servicios</Link></li>
              <li><Link to="/consulta" style={{ color: "#94a3b8", textDecoration: "none" }}>Consulta Pública Gratuita</Link></li>
              <li><Link to="/contacto" style={{ color: "#94a3b8", textDecoration: "none" }}>Contacto Directo</Link></li>
            </ul>
          </div>

          {/* Columna 3: Contacto */}
          <div>
            <h4 style={{ color: "#fff", fontSize: "1rem", fontWeight: "700", marginBottom: "1rem" }}>Contacto Regional</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", fontSize: "0.875rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Phone size={16} color="var(--primary)" /> +54 3704 768538
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Mail size={16} color="var(--primary)" /> contacto@asistenciasanitaria.com
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <MapPin size={16} color="var(--primary)" /> Formosa, Argentina
              </div>
            </div>
          </div>

        </div>

        <div style={{ borderTop: "1px solid var(--gray-700)", paddingTop: "1.5rem", textAlign: "center", fontSize: "0.8rem", color: "#64748b" }}>
          &copy; {new Date().getFullYear()} Asistencia Sanitaria para Adultos Mayores. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};
