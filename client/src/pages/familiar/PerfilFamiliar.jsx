import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import { User, MapPin, Phone, FileText, CheckCircle, Save, ArrowLeft, AlertCircle } from "lucide-react";

export const PerfilFamiliar = () => {
  const { user, updateUser } = useAuth();

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [direccion, setDireccion] = useState("");
  const [notasMedicas, setNotasMedicas] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    try {
      const res = await api.get("/api/familiares/perfil");
      if (res.success && res.data) {
        const fam = res.data;
        setNombre(fam.usuario?.nombre || "");
        setApellido(fam.usuario?.apellido || "");
        setTelefono(fam.telefono || "");
        setDireccion(fam.direccion || "");
        setNotasMedicas(fam.notas_medicas_familiar || "");
      }
    } catch (err) {
      console.error("Error al cargar perfil familiar:", err);
      setErrorMsg("Error al cargar datos del perfil");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await api.put("/api/familiares/perfil", {
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        telefono: telefono.trim(),
        direccion: direccion.trim(),
        notas_medicas_familiar: notasMedicas.trim()
      });

      if (res.success) {
        setSuccessMsg("¡Perfil guardado correctamente!");
        updateUser({ nombre, apellido });
      }
    } catch (err) {
      setErrorMsg(err.message || "Error al actualizar perfil");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="app-container" style={{ textAlign: "center", padding: "4rem" }}>
        <div style={{ width: "36px", height: "36px", border: "3px solid var(--primary-border)", borderTopColor: "var(--primary)", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 1rem auto" }} />
        <p style={{ color: "var(--gray-500)" }}>Cargando perfil...</p>
      </div>
    );
  }

  return (
    <div className="app-container" style={{ maxWidth: "780px" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Mi Perfil de Familiar</h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Datos de contacto y antecedentes médicos del adulto mayor a cuidar</p>
        </div>
        <Link to="/familiar/dashboard" className="btn btn-secondary btn-sm">
          <ArrowLeft size={16} /> Volver al Panel
        </Link>
      </div>

      <div className="glass-card" style={{ padding: "2.5rem" }}>
        
        {successMsg && (
          <div style={{ background: "var(--primary-light)", color: "var(--primary)", border: "1px solid var(--primary-border)", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            <CheckCircle size={18} />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div style={{ background: "var(--danger-light)", color: "var(--danger)", border: "1px solid #fecaca", padding: "0.85rem 1.25rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.5rem", fontSize: "0.9rem" }}>
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Nombre *</label>
              <input
                type="text"
                className="form-control"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Apellido *</label>
              <input
                type="text"
                className="form-control"
                required
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Teléfono / WhatsApp de Contacto</label>
            <input
              type="tel"
              className="form-control"
              placeholder="+54 3704 123456"
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Dirección Domiciliaria Principal</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Av. 25 de Mayo 1240, Formosa"
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: "2rem" }}>
            <label className="form-label">Notas y Antecedentes Médicos del Familiar a Cuidar</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Diagnósticos previos (hipertensión, diabetes, Alzheimer), requerimientos de movilidad, medicación regular..."
              value={notasMedicas}
              onChange={(e) => setNotasMedicas(e.target.value)}
            />
            <span style={{ fontSize: "0.75rem", color: "var(--gray-500)", marginTop: "0.25rem", display: "block" }}>
              Esta información ayuda a que los asistentes sanitarios comprendan el contexto del paciente antes de aceptar el turno.
            </span>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
            <Link to="/familiar/dashboard" className="btn btn-secondary">Cancelar</Link>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ padding: "0.75rem 2rem" }}>
              <Save size={18} /> {saving ? "Guardando..." : "Guardar Perfil"}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
