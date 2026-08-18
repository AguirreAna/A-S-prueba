import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { api } from "../../services/api";
import {
  User,
  Camera,
  FileText,
  Briefcase,
  DollarSign,
  CheckCircle,
  Save,
  ArrowLeft,
  AlertCircle
} from "lucide-react";

export const PerfilAsistente = () => {
  const { user, updateUser } = useAuth();

  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [biografia, setBiografia] = useState("");
  const [aniosExperiencia, setAniosExperiencia] = useState(0);
  const [tarifaHora, setTarifaHora] = useState(15);
  const [experiencia, setExperiencia] = useState("");
  const [serviciosOfrecidos, setServiciosOfrecidos] = useState("");
  
  const [fotoUrl, setFotoUrl] = useState("");
  const [fotoFile, setFotoFile] = useState(null);
  const [cvUrl, setCvUrl] = useState("");
  const [cvFile, setCvFile] = useState(null);

  const [todasEspecialidades, setTodasEspecialidades] = useState([]);
  const [selectedEspecialidades, setSelectedEspecialidades] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    cargarPerfil();
  }, []);

  const cargarPerfil = async () => {
    try {
      const [resPerfil, resEsp] = await Promise.all([
        api.get("/api/asistentes/perfil/mi-perfil"),
        api.get("/api/especializaciones")
      ]);

      if (resEsp.success && Array.isArray(resEsp.data)) {
        setTodasEspecialidades(resEsp.data);
      }

      if (resPerfil.success && resPerfil.data) {
        const ast = resPerfil.data;
        setNombre(ast.usuario?.nombre || "");
        setApellido(ast.usuario?.apellido || "");
        setTelefono(ast.telefono || "");
        setDescripcion(ast.descripcion || "");
        setBiografia(ast.biografia || "");
        setAniosExperiencia(ast.anios_experiencia || 0);
        setTarifaHora(ast.tarifa_hora || 15);
        setExperiencia(ast.experiencia || "");
        setServiciosOfrecidos(ast.servicios_ofrecidos || "");
        setFotoUrl(ast.foto || "");
        setCvUrl(ast.cv || "");
        
        if (Array.isArray(ast.especializaciones)) {
          setSelectedEspecialidades(ast.especializaciones.map(e => e.id));
        }
      }
    } catch (err) {
      console.error("Error al cargar perfil:", err);
      setErrorMsg("Error al cargar los datos del perfil");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleEspecialidad = (id) => {
    setSelectedEspecialidades(prev =>
      prev.includes(id) ? prev.filter(eId => eId !== id) : [...prev, id]
    );
  };

  const handleFotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFotoFile(file);
      setFotoUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const formData = new FormData();
      formData.append("nombre", nombre.trim());
      formData.append("apellido", apellido.trim());
      formData.append("telefono", telefono.trim());
      formData.append("descripcion", descripcion.trim());
      formData.append("biografia", biografia.trim());
      formData.append("anios_experiencia", aniosExperiencia);
      formData.append("tarifa_hora", tarifaHora);
      formData.append("experiencia", experiencia.trim());
      formData.append("servicios_ofrecidos", serviciosOfrecidos.trim());
      formData.append("especializaciones", selectedEspecialidades.join(","));

      if (fotoFile) {
        formData.append("foto", fotoFile);
      }
      if (cvFile) {
        formData.append("cv", cvFile);
      }

      const res = await api.put("/api/asistentes/perfil", formData);
      if (res.success) {
        setSuccessMsg("¡Perfil profesional actualizado exitosamente!");
        updateUser({ nombre, apellido });
        if (res.data?.foto) setFotoUrl(res.data.foto);
        if (res.data?.cv) setCvUrl(res.data.cv);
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
    <div className="app-container" style={{ maxWidth: "880px" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "800", marginBottom: "0.25rem" }}>Mi Perfil Profesional</h1>
          <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Actualiza tus antecedentes, especialidades y tarifas</p>
        </div>
        <Link to="/asistente/dashboard" className="btn btn-secondary btn-sm">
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
          
          {/* Avatar & Datos Básicos */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "2rem", marginBottom: "2rem", borderBottom: "1px solid var(--gray-300)", paddingBottom: "2rem" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-block" }}>
                <img
                  src={fotoUrl || "https://images.unsplash.com/photo-1594824813589-49774640d2f8?w=150&auto=format&fit=crop&q=80"}
                  alt="Avatar"
                  style={{ width: "96px", height: "96px", borderRadius: "50%", objectFit: "cover", border: "3px solid var(--primary-border)" }}
                />
                <label
                  htmlFor="fotoInput"
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    background: "var(--primary)",
                    color: "#fff",
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "var(--shadow-sm)"
                  }}
                >
                  <Camera size={16} />
                </label>
                <input id="fotoInput" type="file" accept="image/*" onChange={handleFotoChange} style={{ display: "none" }} />
              </div>
              <span style={{ display: "block", fontSize: "0.75rem", color: "var(--gray-500)", marginTop: "0.35rem" }}>Cambiar fotografía</span>
            </div>

            <div style={{ flex: 1, minWidth: "260px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <div>
                  <label className="form-label">Nombre *</label>
                  <input type="text" className="form-control" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </div>
                <div>
                  <label className="form-label">Apellido *</label>
                  <input type="text" className="form-control" required value={apellido} onChange={(e) => setApellido(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="form-label">Teléfono de Contacto (WhatsApp) *</label>
                <input type="tel" className="form-control" required value={telefono} onChange={(e) => setTelefono(e.target.value)} />
              </div>
            </div>
          </div>

          {/* Información Profesional */}
          <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "1.25rem" }}>Información Profesional</h3>

          <div className="form-group">
            <label className="form-label">Título o Encabezado Principal *</label>
            <input
              type="text"
              className="form-control"
              placeholder="Ej. Lic. en Enfermería Gerontológica / Acompañante Terapéutico"
              required
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Biografía y Presentación</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="Cuéntale a las familias sobre tu vocación y forma de trabajo..."
              value={biografia}
              onChange={(e) => setBiografia(e.target.value)}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "1.5rem" }}>
            <div className="form-group">
              <label className="form-label">Años de Experiencia</label>
              <input
                type="number"
                min="0"
                max="60"
                className="form-control"
                value={aniosExperiencia}
                onChange={(e) => setAniosExperiencia(parseInt(e.target.value, 10) || 0)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Tarifa por Hora ($ USD)</label>
              <input
                type="number"
                step="0.5"
                min="0"
                className="form-control"
                value={tarifaHora}
                onChange={(e) => setTarifaHora(parseFloat(e.target.value) || 0)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Currículum Vitae (PDF)</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="form-control"
                onChange={(e) => setCvFile(e.target.files[0])}
              />
              {cvUrl && (
                <a href={cvUrl} target="_blank" rel="noreferrer" style={{ fontSize: "0.75rem", color: "var(--primary)", marginTop: "0.25rem", display: "inline-block", fontWeight: "600" }}>
                  Ver CV actual
                </a>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Detalle de Trayectoria / Experiencia Previa</label>
            <textarea
              className="form-control"
              rows={2}
              placeholder="Hospitales, clínicas o atención domiciliaria particular..."
              value={experiencia}
              onChange={(e) => setExperiencia(e.target.value)}
            />
          </div>

          <div className="form-group" style={{ marginBottom: "2rem" }}>
            <label className="form-label">Servicios Específicos que Prestas</label>
            <textarea
              className="form-control"
              rows={2}
              placeholder="Higiene y confort, control de signos vitales, administración de fármacos, paseos..."
              value={serviciosOfrecidos}
              onChange={(e) => setServiciosOfrecidos(e.target.value)}
            />
          </div>

          {/* Especializaciones */}
          <h3 style={{ fontSize: "1.15rem", fontWeight: "700", marginBottom: "0.5rem" }}>Especializaciones Sanitarias</h3>
          <p style={{ color: "var(--gray-500)", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Selecciona las disciplinas en las que posees capacitación certificada:
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0.75rem", marginBottom: "2.5rem" }}>
            {todasEspecialidades.map(esp => {
              const checked = selectedEspecialidades.includes(esp.id);
              return (
                <div
                  key={esp.id}
                  onClick={() => handleToggleEspecialidad(esp.id)}
                  style={{
                    border: `1.5px solid ${checked ? "var(--primary)" : "var(--gray-300)"}`,
                    background: checked ? "var(--primary-light)" : "#fff",
                    padding: "0.75rem 1rem",
                    borderRadius: "var(--radius-md)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    transition: "all 0.15s ease"
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {}}
                    style={{ accentColor: "var(--primary)" }}
                  />
                  <span style={{ fontSize: "0.875rem", fontWeight: "600", color: checked ? "var(--primary)" : "var(--dark-soft)" }}>
                    {esp.nombre}
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
            <Link to="/asistente/dashboard" className="btn btn-secondary">Cancelar</Link>
            <button type="submit" disabled={saving} className="btn btn-primary" style={{ padding: "0.75rem 2rem" }}>
              <Save size={18} /> {saving ? "Guardando cambios..." : "Guardar Perfil"}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
