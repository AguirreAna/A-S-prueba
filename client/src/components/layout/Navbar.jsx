import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSocket } from "../../context/SocketContext";
import { api } from "../../services/api";
import {
  HeartPulse,
  User,
  LogOut,
  Bell,
  MessageSquare,
  Calendar,
  Search,
  Clock,
  Menu,
  X,
  ChevronDown
} from "lucide-react";

export const Navbar = () => {
  const { user, isLoggedIn, role, logout } = useAuth();
  const { unreadCount } = useSocket();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifCount, setNotifCount] = useState(0);

  useEffect(() => {
    if (isLoggedIn) {
      api.get("/api/notificaciones")
        .then(res => {
          if (res.success && typeof res.noLeidas === "number") {
            setNotifCount(res.noLeidas);
          }
        })
        .catch(() => {});
    }
  }, [isLoggedIn, location.pathname, unreadCount]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="glass-card" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: "sticky", top: 0, zIndex: 100 }}>
      <div className="app-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>
        
        {/* Brand Logo */}
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}>
          <div style={{ background: "var(--primary)", color: "#fff", width: "42px", height: "42px", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(5,150,105,0.25)" }}>
            <HeartPulse size={24} />
          </div>
          <div>
            <div style={{ fontWeight: "800", fontSize: "1.15rem", color: "var(--dark)", lineHeight: 1.1 }}>Asistencia Sanitaria</div>
            <div style={{ fontSize: "0.75rem", color: "var(--gray-500)", fontWeight: "500" }}>Adultos Mayores</div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav style={{ display: "none", alignItems: "center", gap: "1.5rem" }} className="desktop-nav">
          <Link to="/" style={{ textDecoration: "none", color: isActive("/") ? "var(--primary)" : "var(--gray-700)", fontWeight: isActive("/") ? "700" : "500", fontSize: "0.925rem" }}>
            Inicio
          </Link>
          <Link to="/informacion" style={{ textDecoration: "none", color: isActive("/informacion") ? "var(--primary)" : "var(--gray-700)", fontWeight: isActive("/informacion") ? "700" : "500", fontSize: "0.925rem" }}>
            Información & FAQ
          </Link>
          <Link to="/consulta" style={{ textDecoration: "none", color: isActive("/consulta") ? "var(--primary)" : "var(--gray-700)", fontWeight: isActive("/consulta") ? "700" : "500", fontSize: "0.925rem" }}>
            Consulta Rápida
          </Link>
          <Link to="/contacto" style={{ textDecoration: "none", color: isActive("/contacto") ? "var(--primary)" : "var(--gray-700)", fontWeight: isActive("/contacto") ? "700" : "500", fontSize: "0.925rem" }}>
            Contacto
          </Link>
        </nav>

        {/* Right Action / User Menu */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {isLoggedIn ? (
            <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
              
              {/* Role specific quick links */}
              {role === "asistente" && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }} className="desktop-nav">
                  <Link to="/asistente/dashboard" className={`btn btn-sm ${isActive("/asistente/dashboard") ? "btn-primary" : "btn-secondary"}`}>
                    Mi Panel
                  </Link>
                  <Link to="/asistente/servicios" className={`btn btn-sm ${isActive("/asistente/servicios") ? "btn-primary" : "btn-secondary"}`} title="Solicitudes">
                    <Calendar size={16} /> Solicitudes
                  </Link>
                  <Link to="/asistente/mensajes" className={`btn btn-sm ${isActive("/asistente/mensajes") ? "btn-primary" : "btn-secondary"}`} title="Chat">
                    <MessageSquare size={16} /> Chat
                  </Link>
                </div>
              )}

              {role === "familiar" && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }} className="desktop-nav">
                  <Link to="/familiar/dashboard" className={`btn btn-sm ${isActive("/familiar/dashboard") ? "btn-primary" : "btn-secondary"}`}>
                    Mi Panel
                  </Link>
                  <Link to="/familiar/asistentes" className={`btn btn-sm ${isActive("/familiar/asistentes") ? "btn-primary" : "btn-secondary"}`}>
                    <Search size={16} /> Buscar
                  </Link>
                  <Link to="/familiar/servicios" className={`btn btn-sm ${isActive("/familiar/servicios") ? "btn-primary" : "btn-secondary"}`}>
                    <Calendar size={16} /> Mis Turnos
                  </Link>
                  <Link to="/familiar/mensajes" className={`btn btn-sm ${isActive("/familiar/mensajes") ? "btn-primary" : "btn-secondary"}`}>
                    <MessageSquare size={16} /> Chat
                  </Link>
                </div>
              )}

              {/* Notification Center Link */}
              <Link
                to={role === "asistente" ? "/asistente/notificaciones" : "/familiar/notificaciones"}
                style={{ position: "relative", color: "var(--gray-700)", padding: "0.5rem", display: "flex", alignItems: "center" }}
                title="Notificaciones"
              >
                <Bell size={20} />
                {notifCount > 0 && (
                  <span style={{ position: "absolute", top: 0, right: 0, background: "var(--danger)", color: "#fff", fontSize: "0.65rem", fontWeight: "bold", width: "18px", height: "18px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {notifCount > 9 ? "9+" : notifCount}
                  </span>
                )}
              </Link>

              {/* Profile / Logout Button */}
              <Link
                to={role === "asistente" ? "/asistente/perfil" : "/familiar/perfil"}
                className="btn btn-secondary btn-sm"
                style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}
              >
                <User size={16} />
                <span style={{ maxWidth: "110px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {user?.nombre || "Mi Cuenta"}
                </span>
              </Link>

              <button onClick={handleLogout} className="btn btn-outline-danger btn-sm" title="Cerrar Sesión">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <Link to="/login" className="btn btn-secondary btn-sm">
                Iniciar Sesión
              </Link>
              <Link to="/registrar" className="btn btn-primary btn-sm">
                Registrarse
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--dark)" }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div style={{ padding: "1.25rem", borderTop: "1px solid var(--gray-300)", background: "#fff", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <Link to="/" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)", fontWeight: "600" }}>Inicio</Link>
          <Link to="/informacion" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)", fontWeight: "600" }}>Información</Link>
          <Link to="/consulta" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)", fontWeight: "600" }}>Consulta Rápida</Link>
          <Link to="/contacto" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)", fontWeight: "600" }}>Contacto</Link>
          {isLoggedIn && (
            <>
              <hr style={{ borderColor: "var(--gray-300)" }} />
              {role === "asistente" ? (
                <>
                  <Link to="/asistente/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--primary)", fontWeight: "600" }}>Mi Panel Asistente</Link>
                  <Link to="/asistente/servicios" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Bandeja de Solicitudes</Link>
                  <Link to="/asistente/disponibilidad" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Horarios Semanales</Link>
                  <Link to="/asistente/mensajes" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Chat en Tiempo Real</Link>
                  <Link to="/asistente/perfil" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Editar Perfil</Link>
                </>
              ) : (
                <>
                  <Link to="/familiar/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--primary)", fontWeight: "600" }}>Mi Panel Familiar</Link>
                  <Link to="/familiar/asistentes" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Directorio de Asistentes</Link>
                  <Link to="/familiar/servicios" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Mis Solicitudes</Link>
                  <Link to="/familiar/mensajes" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Mensajes</Link>
                  <Link to="/familiar/perfil" onClick={() => setMobileMenuOpen(false)} style={{ textDecoration: "none", color: "var(--dark)" }}>Mi Perfil Familiar</Link>
                </>
              )}
              <button onClick={handleLogout} className="btn btn-outline-danger btn-sm" style={{ marginTop: "0.5rem" }}>Cerrar Sesión</button>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
};
