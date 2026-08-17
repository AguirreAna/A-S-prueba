// ==========================================================================
// CONTROL DE AUTENTICACIÓN Y ROLES EN FRONTEND
// ==========================================================================

const Auth = {
  getUser() {
    const raw = localStorage.getItem("usuario");
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem("token");
  },

  isLoggedIn() {
    return Boolean(this.getToken() && this.getUser());
  },

  getRole() {
    const user = this.getUser();
    return user ? user.rol : null;
  },

  setSession(token, user) {
    localStorage.setItem("token", token);
    localStorage.setItem("usuario", JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    window.location.href = "/pages/login.html";
  },

  // Proteger páginas privadas según el rol requerido
  requireRole(requiredRole) {
    if (!this.isLoggedIn()) {
      window.location.href = "/pages/login.html?redirect=" + encodeURIComponent(window.location.pathname);
      return false;
    }

    const currentRole = this.getRole();
    if (requiredRole && currentRole !== requiredRole && currentRole !== "admin") {
      alert(`Acceso denegado. Esta sección está reservada para el rol '${requiredRole}'.`);
      if (currentRole === "asistente") {
        window.location.href = "/pages/asistente/dashboard.html";
      } else {
        window.location.href = "/pages/familiar/dashboard.html";
      }
      return false;
    }
    return true;
  },

  // Redirigir usuarios ya autenticados si entran a /login o /registrar
  redirectIfAuthenticated() {
    if (this.isLoggedIn()) {
      const role = this.getRole();
      if (role === "asistente") {
        window.location.href = "/pages/asistente/dashboard.html";
      } else {
        window.location.href = "/pages/familiar/dashboard.html";
      }
    }
  }
};

window.Auth = Auth;
