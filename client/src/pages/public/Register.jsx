import React, { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { UserCheck, Users, Phone, Mail, Lock, User, AlertCircle, CheckCircle } from "lucide-react";

export const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [rol, setRol] = useState("familiar");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const rolParam = searchParams.get("rol") || searchParams.get("tipo");
    if (rolParam === "asistente") {
      setRol("asistente");
    } else {
      setRol("familiar");
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (password.length < 6) {
      setError("La contraseña debe contener al menos 6 caracteres.");
      return;
    }

    if (rol === "asistente" && !telefono.trim()) {
      setError("El teléfono es obligatorio para los asistentes sanitarios.");
      return;
    }

    setLoading(true);

    try {
      const res = await register({
        nombre: nombre.trim(),
        apellido: apellido.trim(),
        email: email.trim(),
        telefono: telefono.trim(),
        password,
        confirmPassword,
        rol
      });

      if (rol === "asistente") {
        navigate("/asistente/dashboard");
      } else {
        navigate("/familiar/dashboard");
      }
    } catch (err) {
      setError(err.message || "Error al crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container" style={{ maxWidth: "620px" }}>
      <div className="glass-card" style={{ padding: "2.5rem" }}>
        
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.65rem", fontWeight: "800", marginBottom: "0.35rem" }}>Crea tu Cuenta</h2>
          <p style={{ color: "var(--gray-500)", fontSize: "0.9rem" }}>Elige tu perfil y completa tus datos para comenzar</p>
        </div>

        {/* Selector de Rol */}
        <div style={{ marginBottom: "1.75rem" }}>
          <label className="form-label" style={{ textAlign: "center", marginBottom: "0.75rem" }}>¿Cómo deseas registrarte?</label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            
            <div
              onClick={() => setRol("familiar")}
              style={{
                border: `2px solid ${rol === "familiar" ? "var(--primary)" : "var(--gray-300)"}`,
                background: rol === "familiar" ? "var(--primary-light)" : "#fff",
                padding: "1.25rem 1rem",
                borderRadius: "var(--radius-lg)",
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s ease"
              }}
            >
              <div style={{ color: "var(--primary)", display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                <Users size={28} />
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.2rem" }}>Familiar / Tutor</h4>
              <p style={{ fontSize: "0.75rem", color: "var(--gray-500)" }}>Busca asistencia para un ser querido</p>
            </div>

            <div
              onClick={() => setRol("asistente")}
              style={{
                border: `2px solid ${rol === "asistente" ? "var(--primary)" : "var(--gray-300)"}`,
                background: rol === "asistente" ? "var(--primary-light)" : "#fff",
                padding: "1.25rem 1rem",
                borderRadius: "var(--radius-lg)",
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s ease"
              }}
            >
              <div style={{ color: "var(--primary)", display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                <UserCheck size={28} />
              </div>
              <h4 style={{ fontSize: "1rem", fontWeight: "700", marginBottom: "0.2rem" }}>Asistente Sanitario</h4>
              <p style={{ fontSize: "0.75rem", color: "var(--gray-500)" }}>Ofrece servicios de cuidado y salud</p>
            </div>

          </div>
        </div>

        {error && (
          <div style={{ background: "var(--danger-light)", color: "var(--danger)", border: "1px solid #fecaca", padding: "0.75rem 1rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", fontSize: "0.85rem" }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Nombre *</label>
              <input
                type="text"
                className="form-control"
                placeholder="Ej. Juan"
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
                placeholder="Ej. Pérez"
                required
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Correo Electrónico *</label>
            <input
              type="email"
              className="form-control"
              placeholder="tu@correo.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Teléfono de Contacto {rol === "asistente" ? "*" : "(opcional)"}
            </label>
            <input
              type="tel"
              className="form-control"
              placeholder="+54 3704 123456"
              required={rol === "asistente"}
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
            />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Contraseña *</label>
              <input
                type="password"
                className="form-control"
                placeholder="Mínimo 6 caracteres"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Confirmar Contraseña *</label>
              <input
                type="password"
                className="form-control"
                placeholder="Repite la contraseña"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: "100%", padding: "0.85rem", marginTop: "0.5rem" }}>
            <CheckCircle size={18} /> {loading ? "Creando cuenta..." : "Completar Registro"}
          </button>
        </form>

        <div style={{ borderTop: "1px solid var(--gray-300)", marginTop: "2rem", paddingTop: "1.25rem", textAlign: "center" }}>
          <p style={{ color: "var(--gray-500)", fontSize: "0.875rem" }}>
            ¿Ya tienes una cuenta registrada? <Link to="/login" style={{ color: "var(--primary)", fontWeight: "700", textDecoration: "none" }}>Inicia sesión aquí</Link>
          </p>
        </div>

      </div>
    </div>
  );
};
