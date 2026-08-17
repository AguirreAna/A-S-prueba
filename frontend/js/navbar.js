// ==========================================================================
// RENDERIZADO DINÁMICO DE LA BARRA DE NAVEGACIÓN (NAVBAR)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar();
  cargarNotificacionesBadge();
});

function renderNavbar() {
  const navContainer = document.getElementById("main-navbar-container");
  if (!navContainer) return;

  const user = window.Auth ? window.Auth.getUser() : null;
  const isLogged = Boolean(user);
  const currentPath = window.location.pathname;

  let navLinksHtml = "";
  let userMenuHtml = "";

  if (!isLogged) {
    // Menú para visitantes / invitados
    navLinksHtml = `
      <li class="nav-item"><a class="nav-link ${currentPath.endsWith("index.html") || currentPath === "/" ? "active text-success fw-bold" : ""}" href="/pages/index.html">Inicio</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.endsWith("informacion.html") ? "active text-success fw-bold" : ""}" href="/pages/informacion.html">Información</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.endsWith("contacto.html") ? "active text-success fw-bold" : ""}" href="/pages/contacto.html">Contacto</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.endsWith("consulta.html") ? "active text-success fw-bold" : ""}" href="/pages/consulta.html"><i class="bi bi-chat-dots me-1"></i>Consulta Pública</a></li>
    `;

    userMenuHtml = `
      <div class="dropdown me-2">
        <button class="btn btn-outline-success dropdown-toggle" type="button" id="dropdownRegistro" data-bs-toggle="dropdown" aria-expanded="false">
          Registrarse
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="dropdownRegistro">
          <li><a class="dropdown-item py-2" href="/pages/registrar.html?rol=asistente"><i class="bi bi-person-badge text-success me-2"></i>Soy Asistente Sanitario</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item py-2" href="/pages/registrar.html?rol=familiar"><i class="bi bi-people text-primary me-2"></i>Soy Familiar / Tutor</a></li>
        </ul>
      </div>
      <a href="/pages/login.html" class="btn btn-success"><i class="bi bi-box-arrow-in-right me-1"></i>Iniciar Sesión</a>
    `;
  } else if (user.rol === "asistente") {
    // Menú para Asistente Sanitario
    navLinksHtml = `
      <li class="nav-item"><a class="nav-link ${currentPath.includes("asistente/dashboard") ? "active text-success fw-bold" : ""}" href="/pages/asistente/dashboard.html"><i class="bi bi-grid me-1"></i>Panel</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("asistente/servicios") ? "active text-success fw-bold" : ""}" href="/pages/asistente/servicios.html"><i class="bi bi-calendar-check me-1"></i>Solicitudes</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("asistente/mensajes") ? "active text-success fw-bold" : ""}" href="/pages/asistente/mensajes.html"><i class="bi bi-chat-text me-1"></i>Mensajes</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("asistente/disponibilidad") ? "active text-success fw-bold" : ""}" href="/pages/asistente/disponibilidad.html"><i class="bi bi-clock me-1"></i>Disponibilidad</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("asistente/perfil") ? "active text-success fw-bold" : ""}" href="/pages/asistente/perfil.html"><i class="bi bi-person-vcard me-1"></i>Mi Perfil</a></li>
    `;

    userMenuHtml = `
      <a href="/pages/asistente/notificaciones.html" class="btn btn-light position-relative me-3 border" title="Notificaciones">
        <i class="bi bi-bell"></i>
        <span id="nav-notif-badge" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger d-none">0</span>
      </a>
      <div class="dropdown">
        <button class="btn btn-light border dropdown-toggle d-flex align-items-center gap-2" type="button" id="userMenu" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="bi bi-person-circle fs-5 text-success"></i>
          <span class="fw-medium">${user.nombre}</span>
          <span class="badge bg-success-subtle text-success border border-success-subtle">Asistente</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="userMenu">
          <li><a class="dropdown-item" href="/pages/asistente/perfil.html"><i class="bi bi-person me-2"></i>Editar Perfil</a></li>
          <li><a class="dropdown-item" href="/pages/asistente/servicios.html"><i class="bi bi-card-checklist me-2"></i>Mis Servicios</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="Auth.logout()"><i class="bi bi-box-arrow-right me-2"></i>Cerrar Sesión</button></li>
        </ul>
      </div>
    `;
  } else if (user.rol === "familiar") {
    // Menú para Familiar / Tutor
    navLinksHtml = `
      <li class="nav-item"><a class="nav-link ${currentPath.includes("familiar/dashboard") ? "active text-success fw-bold" : ""}" href="/pages/familiar/dashboard.html"><i class="bi bi-grid me-1"></i>Panel</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("familiar/asistentes") ? "active text-success fw-bold" : ""}" href="/pages/familiar/asistentes.html"><i class="bi bi-search me-1"></i>Buscar Asistentes</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("familiar/servicios") ? "active text-success fw-bold" : ""}" href="/pages/familiar/servicios.html"><i class="bi bi-calendar2-heart me-1"></i>Mis Solicitudes</a></li>
      <li class="nav-item"><a class="nav-link ${currentPath.includes("familiar/mensajes") ? "active text-success fw-bold" : ""}" href="/pages/familiar/mensajes.html"><i class="bi bi-chat-text me-1"></i>Mensajes</a></li>
    `;

    userMenuHtml = `
      <a href="/pages/familiar/notificaciones.html" class="btn btn-light position-relative me-3 border" title="Notificaciones">
        <i class="bi bi-bell"></i>
        <span id="nav-notif-badge" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger d-none">0</span>
      </a>
      <div class="dropdown">
        <button class="btn btn-light border dropdown-toggle d-flex align-items-center gap-2" type="button" id="userMenu" data-bs-toggle="dropdown" aria-expanded="false">
          <i class="bi bi-person-circle fs-5 text-primary"></i>
          <span class="fw-medium">${user.nombre}</span>
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle">Familiar</span>
        </button>
        <ul class="dropdown-menu dropdown-menu-end shadow-sm" aria-labelledby="userMenu">
          <li><a class="dropdown-item" href="/pages/familiar/perfil.html"><i class="bi bi-person me-2"></i>Mi Perfil</a></li>
          <li><a class="dropdown-item" href="/pages/familiar/servicios.html"><i class="bi bi-heart me-2"></i>Servicios Solicitados</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><button class="dropdown-item text-danger" onclick="Auth.logout()"><i class="bi bi-box-arrow-right me-2"></i>Cerrar Sesión</button></li>
        </ul>
      </div>
    `;
  }

  navContainer.innerHTML = `
    <header class="border-bottom bg-white sticky-top shadow-sm">
      <div class="container d-flex flex-wrap align-items-center justify-content-between py-2">
        <a href="/pages/index.html" class="text-decoration-none d-flex align-items-center gap-2">
          <div class="icon-circle-lg" style="width: 42px; height: 42px; font-size: 1.2rem;">
            <i class="bi bi-hospital"></i>
          </div>
          <div>
            <span class="navbar-brand-title d-block">Asistencia Sanitaria</span>
            <span class="navbar-brand-sub">para adultos mayores</span>
          </div>
        </a>
        <div class="d-flex align-items-center">
          ${userMenuHtml}
        </div>
      </div>
      <nav class="bg-light border-top">
        <div class="container">
          <ul class="nav py-1 gap-2">
            ${navLinksHtml}
          </ul>
        </div>
      </nav>
    </header>
  `;
}

// Cargar contador de notificaciones no leídas si el usuario está autenticado
async function cargarNotificacionesBadge() {
  if (!window.Auth || !window.Auth.isLoggedIn() || !window.API) return;

  try {
    const res = await window.API.get("/api/notificaciones");
    if (res && res.success && res.noLeidas > 0) {
      const badge = document.getElementById("nav-notif-badge");
      if (badge) {
        badge.textContent = res.noLeidas > 99 ? "99+" : res.noLeidas;
        badge.classList.remove("d-none");
      }
    }
  } catch (err) {
    // Silencioso
  }
}
window.cargarNotificacionesBadge = cargarNotificacionesBadge;
