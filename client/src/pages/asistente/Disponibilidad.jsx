import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { Clock, Calendar, CheckCircle2, ArrowLeft, Save, AlertCircle } from "lucide-react";

const DIAS = [
  { id: 1, nombre: "Lunes" },
  { id: 2, nombre: "Martes" },
  { id: 3, nombre: "Miércoles" },
  { id: 4, nombre: "Jueves" },
  { id: 5, nombre: "Viernes" },
  { id: 6, nombre: "Sábado" },
  { id: 0, nombre: "Domingo" }
];

export const Disponibilidad = () => {
  const [disponibleGeneral, setDisponibleGeneral] = useState(true);
  const [horarios, setHorarios] = useState(() =>
    DIAS.map(d => ({
      dia_semana: d.id,
      nombre: d.nombre,
      activo: d.id >= 1 && d.id <= 5,
      hora_inicio: "08:00",
      hora_fin: "16:00"
    }))
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    cargarDisponibilidad();
  }, []);

  const cargarDisponibilidad = async () => {
    try {
      const [resPerfil, resDisp] = await Promise.all([
        api.get("/api/asistentes/perfil/mi-perfil"),
        api.get("/api/asistentes/disponibilidad")
      ]);

      if (resPerfil.success && resPerfil.data) {
        setDisponibleGeneral(resPerfil.data.disponible);
      }

      if (resDisp.success && Array.isArray(resDisp.data)) {
        setHorarios(DIAS.map(d => {
          const config = resDisp.data.find(h => h.dia_semana === d.id);
          return {
            dia_semana: d.id,
            nombre: d.nombre,
            activo: config ? Boolean(config.activo) : false,
            hora_inicio: config?.hora_inicio || "08:00",
            hora_fin: config?.hora_fin || "16:00"
          };
        }));
      }
    } catch (err) {
      console.error("Error al cargar disponibilidad:", err);
      setErrorMsg("Error al cargar horarios");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleDia = (diaId) => {
    setHorarios(prev =>
      prev.map(h => h.dia_semana === diaId ? { ...h, activo: !h.activo } : h)
    );
  };

  const handleHoraChange = (diaId, campo, valor) => {
    setHorarios(prev =>
      prev.map(h => h.dia_semana === diaId ? { ...h, [campo]: valor } : h)
    );
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const payloadHorarios = horarios
        .filter(h => h.activo)
        .map(h => ({
          dia_semana: h.dia_semana,
          hora_inicio: h.hora_inicio,
          hora_fin: h.hora_fin,
          activo: true
        }));

      const res = await api.put("/api/asistentes/disponibilidad", {
        disponible: disponibleGeneral,
        horarios: payloadHorarios
      });

      if (res.success) {
        setSuccessMsg("¡Horarios y disponibilidad guardados correctamente!");
      }
    } catch (err) {
      setErrorMsg(err.message || "Error al guardar horarios");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="app-container" style={{ textAlign: "center", padding: "4rem" }}>
        <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
        <p style={{ color: "var(--gray-500)" }}>Cargando disponibilidad...</p>
      </div>
    );
  }

  return (
    <div className="app-container" style={{ maxWidth: "840px" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Horarios Semanales</h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Configura los días y franjas horarias en las que puedes atender pacientes</p>
        </div>
        <Link to="/asistente/dashboard" className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Volver al Panel
        </Link>
      </div>

      <div className="glass-card" style={{ padding: "2.5rem" }}>
        
        {successMsg && (
          <div style={{ background: "var(--primary-light)", color: "var(--primary)", border: "1px solid var(--primary-border)", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            <CheckCircle2 size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div style={{ background: "var(--danger-light)", color: "var(--danger)", border: "1px solid #fecaca", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleGuardar}>
          
          {/* Disponibilidad General */}
          <div style={{ background: "#f8fafc", padding: "1.25rem", borderRadius: "var(--radius-md)", border: "1px solid var(--gray-300)", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
            <div>
              <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.2rem" }}>Disponibilidad General</h4>
              <p style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>Si desactivas esta opción, aparecerás como "No disponible" para todas las búsquedas</p>
            </div>
            <button
              type="button"
              onClick={() => setDisponibleGeneral(!disponibleGeneral)}
              className={`btn btn-sm ${disponibleGeneral ? "btn-primary" : "btn-secondary"}`}
            >
              {disponibleGeneral ? "Actualmente Disponible" : "No Disponible"}
            </button>
          </div>

          <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "1rem" }}>Matriz de Atención Semanal</h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
            {horarios.map(h => (
              <div
                key={h.dia_semana}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "1rem 1.25rem",
                  background: h.activo ? "#ffffff" : "#f8fafc",
                  borderRadius: "var(--radius-md)",
                  border: `1.5px solid ${h.activo ? "var(--primary-border)" : "var(--gray-300)"}`,
                  opacity: h.activo ? 1 : 0.65,
                  transition: "all 0.2s ease",
                  flexWrap: "wrap",
                  gap: "0.75rem"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", minWidth: "140px" }}>
                  <input
                    type="checkbox"
                    checked={h.activo}
                    onChange={() => handleToggleDia(h.dia_semana)}
                    style={{ accentColor: "var(--primary)", width: "18px", height: "18px", cursor: "pointer" }}
                  />
                  <span style={{ fontWeight: "700", color: h.activo ? "var(--dark)" : "var(--gray-500)", fontSize: "0.95rem" }}>
                    {h.nombre}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>Desde:</span>
                    <input
                      type="time"
                      className="form-control"
                      style={{ padding: "0.35rem 0.6rem", width: "120px", fontSize: "0.85rem" }}
                      disabled={!h.activo}
                      value={h.hora_inicio}
                      onChange={(e) => handleHoraChange(h.dia_semana, "hora_inicio", e.target.value)}
                    />
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
                    <span style={{ fontSize: "0.8rem", color: "var(--gray-500)" }}>Hasta:</span>
                    <input
                      type="time"
                      className="form-control"
                      style={{ padding: "0.35rem 0.6rem", width: "120px", fontSize: "0.85rem" }}
                      disabled={!h.activo}
                      value={h.hora_fin}
                      onChange={(e) => handleHoraChange(h.dia_semana, "hora_fin", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
            <Link to="/asistente/dashboard" className="btn btn-secondary">Cancelar</Link>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ padding: "0.75rem 2rem" }}>
              <Save size={18} /> {saving ? "Guardando..." : "Guardar Horarios"}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
