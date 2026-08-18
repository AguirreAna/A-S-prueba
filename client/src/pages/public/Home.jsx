import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import {
  ShieldCheck,
  Search,
  UserPlus,
  Clock,
  MessageCircle,
  Star,
  ArrowRight,
  HeartHandshake,
  Activity,
  CheckCircle2
} from "lucide-react";

export const Home = () => {
  const [destacados, setDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/api/asistentes", { limit: 3 })
      .then(res => {
        if (res.success && Array.isArray(res.data)) {
          setDestacados(res.data);
        }
      })
      .catch(err => console.error("Error al cargar asistentes:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app-container">
      
      {/* Hero Section */}
      <section
        className="glass-card"
        style={{
          padding: "3.5rem 2.5rem",
          marginBottom: "3rem",
          background: "linear-gradient(135deg, #ecfdf5 0%, #e0f2fe 100%)",
          border: "1px solid #a7f3d0",
          borderRadius: "var(--radius-xl)"
        }}
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2.5rem", alignItems: "center" }}>
          <div>
            <span className="badge badge-success" style={{ marginBottom: "1.25rem", padding: "0.4rem 0.9rem" }}>
              <ShieldCheck size={16} /> Asistencia Profesional Verificada
            </span>
            <h1 style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--dark)", marginBottom: "1.25rem", lineHeight: "1.2" }}>
              Encuentra el <span className="text-gradient">asistente sanitario ideal</span> para tu familiar
            </h1>
            <p style={{ color: "var(--gray-700)", fontSize: "1.1rem", marginBottom: "2rem", lineHeight: "1.6" }}>
              Conectamos de forma transparente a familias con enfermeros, kinesiólogos y cuidadores especializados en adultos mayores. Seguridad, confianza y acompañamiento humanizado.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
              <Link to="/familiar/asistentes" className="btn btn-primary btn-lg">
                <Search size={18} /> Buscar Asistente
              </Link>
              <Link to="/registrar?rol=asistente" className="btn btn-outline-primary btn-lg">
                <UserPlus size={18} /> Ofrecer mis Servicios
              </Link>
              <Link to="/consulta" className="btn btn-secondary btn-lg" style={{ background: "#ffffff" }}>
                <MessageCircle size={18} color="var(--primary)" /> Consulta Rápida
              </Link>
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <img
              src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=700&auto=format&fit=crop&q=80"
              alt="Cuidado de adultos mayores"
              style={{ width: "100%", maxHeight: "380px", objectFit: "cover", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-xl)" }}
            />
          </div>
        </div>
      </section>

      {/* Características del Servicio */}
      <section style={{ marginBottom: "4rem", textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "800", marginBottom: "0.75rem" }}>Cuidado integral, seguro y transparente</h2>
        <p style={{ color: "var(--gray-500)", maxWidth: "650px", margin: "0 auto 2.5rem auto" }}>
          Diseñado para brindar tranquilidad total a las familias y herramientas de gestión eficientes a los profesionales.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          
          <div className="glass-card interactive-card" style={{ padding: "2rem", textAlign: "center" }}>
            <div style={{ background: "var(--primary-light)", color: "var(--primary)", width: "56px", height: "56px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem auto" }}>
              <HeartHandshake size={28} />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Cuidados a Domicilio</h3>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Control de signos vitales, administración de medicación, higiene y confort adaptados a cada necesidad.</p>
          </div>

          <div className="glass-card interactive-card" style={{ padding: "2rem", textAlign: "center" }}>
            <div style={{ background: "var(--secondary-light)", color: "var(--secondary)", width: "56px", height: "56px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem auto" }}>
              <Clock size={28} />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Disponibilidad en Vivo</h3>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Visualiza qué profesionales están libres en este momento y coordina turnos según tus horarios familiares.</p>
          </div>

          <div className="glass-card interactive-card" style={{ padding: "2rem", textAlign: "center" }}>
            <div style={{ background: "#fef3c7", color: "#d97706", width: "56px", height: "56px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem auto" }}>
              <Activity size={28} />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700", marginBottom: "0.5rem" }}>Chat & Multimedia</h3>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Envía recetas médicas, notas de voz, consultas directas y geolocalización segura en tiempo real.</p>
          </div>

        </div>
      </section>

      {/* Asistentes Destacados */}
      <section style={{ marginBottom: "4rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
          <div>
            <h2 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Profesionales Destacados</h2>
            <p style={{ color: "var(--gray-500)", fontSize: "0.95rem" }}>Asistentes sanitarios con las mejores calificaciones de la comunidad</p>
          </div>
          <Link to="/familiar/asistentes" className="btn btn-outline-primary btn-sm">
            Ver todos <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "3rem" }}>
            <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
            <p style={{ color: "var(--gray-500)" }}>Cargando profesionales destacados...</p>
          </div>
        ) : destacados.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {destacados.map(ast => (
              <div key={ast.id} className="glass-card interactive-card" style={{ padding: "1.5rem", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
                  <img
                    src={ast.foto || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=150&auto=format&fit=crop&q=80"}
                    alt={ast.usuario?.nombre}
                    style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", border: "2px solid var(--primary-border)" }}
                  />
                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: "700", marginBottom: "0.2rem" }}>
                      {ast.usuario?.nombre} {ast.usuario?.apellido}
                    </h3>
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
                  {(ast.especializaciones || []).slice(0, 2).map(e => (
                    <span key={e.id} className="badge badge-neutral" style={{ fontSize: "0.72rem" }}>{e.nombre}</span>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--gray-300)", paddingTop: "1rem", marginTop: "auto" }}>
                  <div>
                    <span style={{ fontSize: "0.75rem", color: "var(--gray-500)", display: "block" }}>Tarifa estimada</span>
                    <span style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--primary)" }}>${ast.tarifa_hora || 15}/h</span>
                  </div>
                  <Link to={`/familiar/asistentes/${ast.id}`} className="btn btn-outline-primary btn-sm">
                    Ver Perfil
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass-card" style={{ padding: "2rem", textAlign: "center", color: "var(--gray-500)" }}>
            No hay asistentes registrados para mostrar en este momento.
          </div>
        )}
      </section>

    </div>
  );
};
