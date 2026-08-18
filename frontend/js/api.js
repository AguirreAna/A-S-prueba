// ==========================================================================
// CLIENTE HTTP CENTRALIZADO (API) — ASISTENCIA SANITARIA
// ==========================================================================

const API_BASE_URL = (window.location.origin && window.location.origin !== "null" && !window.location.origin.startsWith("file"))
  ? window.location.origin
  : "http://localhost:3000";

class ApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  getToken() {
    return localStorage.getItem("token");
  }

  getHeaders(isMultipart = false) {
    const headers = {};
    if (!isMultipart) {
      headers["Content-Type"] = "application/json";
    }
    const token = this.getToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
  }

  async request(endpoint, options = {}) {
    const url = endpoint.startsWith("http") ? endpoint : `${this.baseUrl}${endpoint.startsWith("/") ? "" : "/"}${endpoint}`;
    
    const isMultipart = options.body instanceof FormData;
    const headers = {
      ...this.getHeaders(isMultipart),
      ...(options.headers || {})
    };

    const config = {
      ...options,
      headers
    };

    if (options.body && !isMultipart && typeof options.body === "object") {
      config.body = JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, config);
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        // Si el token expiró o es inválido, limpiar sesión y redirigir
        if (response.status === 401 && !url.includes("/login") && !url.includes("/register")) {
          localStorage.removeItem("token");
          localStorage.removeItem("usuario");
          window.location.href = "/pages/login.html?expired=true";
        }
        
        const error = new Error(data.message || data.msg || "Error en la petición");
        error.status = response.status;
        error.data = data;
        throw error;
      }

      return data;
    } catch (error) {
      console.error(`API Error [${options.method || "GET"} ${endpoint}]:`, error);
      throw error;
    }
  }

  get(endpoint, params = {}) {
    let url = endpoint;
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        query.append(key, val);
      }
    });
    const queryString = query.toString();
    if (queryString) {
      url += (url.includes("?") ? "&" : "?") + queryString;
    }
    return this.request(url, { method: "GET" });
  }

  post(endpoint, body = {}) {
    return this.request(endpoint, { method: "POST", body });
  }

  put(endpoint, body = {}) {
    return this.request(endpoint, { method: "PUT", body });
  }

  patch(endpoint, body = {}) {
    return this.request(endpoint, { method: "PATCH", body });
  }

  delete(endpoint) {
    return this.request(endpoint, { method: "DELETE" });
  }

  upload(endpoint, formData) {
    return this.request(endpoint, { method: "POST", body: formData });
  }
}

// Instancia global exportada
const API = new ApiClient();
window.API = API;

// Utilidad para mostrar alertas / toast en interfaz
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container position-fixed bottom-0 end-0 p-3";
    document.body.appendChild(container);
  }

  const bgClass = type === "success" ? "bg-success text-white" : type === "error" ? "bg-danger text-white" : "bg-primary text-white";
  const toastId = "toast_" + Date.now();

  const toastHtml = `
    <div id="${toastId}" class="toast align-items-center ${bgClass} border-0 show" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="d-flex">
        <div class="toast-body">
          ${message}
        </div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close" onclick="document.getElementById('${toastId}').remove()"></button>
      </div>
    </div>
  `;

  container.insertAdjacentHTML("beforeend", toastHtml);
  setTimeout(() => {
    const el = document.getElementById(toastId);
    if (el) el.remove();
  }, 4000);
}
window.showToast = showToast;
