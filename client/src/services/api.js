// ==========================================================================
// CLIENTE API HTTP CENTRALIZADO PARA REACT
// ==========================================================================

const API_BASE_URL = ""; // Las peticiones relativas pasan por el proxy de Vite o Express

export const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem("token");
    const headers = { ...options.headers };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    if (!(options.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    const config = {
      ...options,
      headers
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    let data;
    try {
      data = await response.json();
    } catch {
      data = { success: false, message: "Respuesta no válida del servidor" };
    }

    if (response.status === 401) {
      // Sesión expirada o token inválido
      if (token && !window.location.pathname.includes("/login")) {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        window.location.href = "/login?expired=1";
      }
    }

    if (!response.ok) {
      const error = new Error(data.message || data.msg || `Error HTTP ${response.status}`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  },

  get(endpoint, params = {}) {
    const query = new URLSearchParams(params).toString();
    const url = query ? `${endpoint}?${query}` : endpoint;
    return this.request(url, { method: "GET" });
  },

  post(endpoint, body = {}) {
    return this.request(endpoint, {
      method: "POST",
      body: body instanceof FormData ? body : JSON.stringify(body)
    });
  },

  put(endpoint, body = {}) {
    return this.request(endpoint, {
      method: "PUT",
      body: body instanceof FormData ? body : JSON.stringify(body)
    });
  },

  patch(endpoint, body = {}) {
    return this.request(endpoint, {
      method: "PATCH",
      body: body instanceof FormData ? body : JSON.stringify(body)
    });
  },

  delete(endpoint) {
    return this.request(endpoint, { method: "DELETE" });
  }
};
