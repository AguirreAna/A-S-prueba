import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Lock, Mail, Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";

export const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login(email.trim(), password);
      if (res.user.rol === "asistente") {
        navigate("/asistente/dashboard");
      } else {
        navigate("/familiar/dashboard");
      }
    } catch (err) {
      setError(err.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container" style={{ maxWidth: "460px" }}>
      <div className="glass-card" style={{ padding: "2.5rem" }}>
        
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{ background: "var(--primary-light)", color: "var(--primary)", width: "56px", height: "56px", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem auto" }}>
            <Lock size={26} />
          </div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "800", marginBottom: "0.25rem" }}>Iniciar Sesión</h2>
          <p style={{ color: "var(--gray-500)", fontSize: "0.875rem" }}>Ingresa tus credenciales para acceder a tu panel</p>
        </div>

        {error && (
          <div style={{ background: "var(--danger-light)", color: "var(--danger)", border: "1px solid #fecaca", padding: "0.75rem 1rem", borderRadius: "var(--radius-md)", display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1.25rem", fontSize: "0.85rem" }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          
          <div className="form-group">
            <label className="form-label">Correo Electrónico</label>
            <div style={{ position: "relative" }}>
              <input
                type="email"
                className="form-control"
                style={{ paddingLeft: "2.5rem" }}
                placeholder="ejemplo@correo.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Mail size={18} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)" }} />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: "1.75rem" }}>
            <label className="form-label">Contraseña</label>
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                style={{ paddingLeft: "2.5rem", paddingRight: "2.5rem" }}
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock size={18} style={{ position: "absolute", left: "0.85rem", top: "50%", transform: "translateY(-50%)", color: "var(--gray-400)" }} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: "absolute", right: "0.85rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--gray-500)" }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: "100%", padding: "0.8rem" }}>
            <LogIn size={18} /> {loading ? "Ingresando..." : "Ingresar a mi Cuenta"}
          </button>
        </form>

        <div style={{ borderTop: "1px solid var(--gray-300)", marginTop: "2rem", paddingTop: "1.5rem", textAlign: "center" }}>
          <p style={{ color: "var(--gray-500)", fontSize: "0.875rem", marginBottom: "0.75rem" }}>¿Aún no tienes una cuenta?</p>
          <div style={{ display: "flex", gap: "0.5rem", justifyContent: "center" }}>
            <Link to="/registrar?rol=familiar" className="btn btn-secondary btn-sm">Registro Familiar</Link>
            <Link to="/registrar?rol=asistente" className="btn btn-outline-primary btn-sm">Registro Asistente</Link>
          </div>
        </div>

      </div>
    </div>
  );
};
