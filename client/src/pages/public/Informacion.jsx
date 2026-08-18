import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, HelpCircle, Users, UserCheck } from "lucide-react";

export const Informacion = () => {
  return (
    <div className="app-container" style={{ maxWidth: "900px" }}>
      
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h1 style={{ fontSize: "2.25rem", fontWeight: "800", marginBottom: "0.5rem" }}>Información y Preguntas Frecuentes</h1>
        <p style={{ color: "var(--gray-500)", maxWidth: "650px", margin: "0 auto" }}>
          Conoce cómo funciona nuestra plataforma y cómo garantizamos una atención de excelencia para adultos mayores.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
        
        <div className="glass-card" style={{ padding: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <div style={{ background: "var(--secondary-light)", color: "var(--secondary)", width: "44px", height: "44px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Users size={24} />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700" }}>Para Familias y Tutores</h3>
          </div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.9rem", color: "var(--gray-700)", marginBottom: "1.5rem" }}>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Explora perfiles verificados con experiencia certificada.</li>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Filtra por especialidades (Enfermería, Kinesiología, Alzheimer).</li>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Chatea directamente, comparte recetas y ubicación del domicilio.</li>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Califica el servicio prestado con 1 a 5 estrellas.</li>
          </ul>
          <Link to="/registrar?rol=familiar" className="btn btn-outline-primary btn-sm" style={{ width: "100%" }}>
            Registrarme como Familiar
          </Link>
        </div>

        <div className="glass-card" style={{ padding: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
            <div style={{ background: "var(--primary-light)", color: "var(--primary)", width: "44px", height: "44px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <UserCheck size={24} />
            </div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "700" }}>Para Asistentes Sanitarios</h3>
          </div>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", fontSize: "0.9rem", color: "var(--gray-700)", marginBottom: "1.5rem" }}>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Crea tu perfil profesional con bio, tarifa y CV en PDF.</li>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Define tus horarios semanales y activa tu disponibilidad.</li>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Recibe solicitudes organizadas para aceptar o rechazar.</li>
            <li style={{ display: "flex", gap: "0.5rem" }}><CheckCircle2 size={18} color="var(--primary)" /> Construye tu reputación con opiniones y valoraciones verificadas.</li>
          </ul>
          <Link to="/registrar?rol=asistente" className="btn btn-primary btn-sm" style={{ width: "100%" }}>
            Registrarme como Asistente
          </Link>
        </div>

      </div>

      {/* Preguntas Frecuentes */}
      <div className="glass-card" style={{ padding: "2.5rem" }}>
        <h3 style={{ fontSize: "1.35rem", fontWeight: "800", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <HelpCircle size={22} color="var(--primary)" /> Preguntas Frecuentes
        </h3>

        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ borderBottom: "1px solid var(--gray-300)", paddingBottom: "1rem" }}>
            <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.35rem" }}>¿Cómo se verifica la identidad de los asistentes?</h4>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>
              Los asistentes deben completar su registro profesional adjuntando su teléfono de contacto, años de experiencia, biografía y su Currículum Vitae en formato PDF para validación de antecedentes.
            </p>
          </div>

          <div style={{ borderBottom: "1px solid var(--gray-300)", paddingBottom: "1rem" }}>
            <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.35rem" }}>¿Cómo puedo realizar una consulta previa sin registrarme?</h4>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>
              Puedes utilizar nuestra sección de <Link to="/consulta" style={{ color: "var(--primary)", fontWeight: "600" }}>Consulta Pública</Link>, donde un asistente virtual de triage te brindará orientación inmediata sin necesidad de ingresar credenciales.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: "1.05rem", fontWeight: "700", marginBottom: "0.35rem" }}>¿Cómo se calculan las valoraciones de los profesionales?</h4>
            <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>
              Solo los familiares que hayan contratado y concluido un servicio pueden emitir una valoración de 1 a 5 estrellas. El promedio de estrellas se calcula automáticamente en el servidor tras cada servicio calificado.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
