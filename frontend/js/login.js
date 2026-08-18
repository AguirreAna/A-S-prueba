// ==========================================================================
// LÓGICA DE INICIO DE SESIÓN (LOGIN)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  if (window.Auth) {
    Auth.redirectIfAuthenticated();
  }

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("expired")) {
    const alertBox = document.getElementById("login-alert");
    if (alertBox) {
      alertBox.textContent = "Tu sesión ha expirado. Por favor inicia sesión nuevamente.";
      alertBox.classList.remove("d-none");
    }
  }

  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", handleLogin);
  }
});

function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  if (input) {
    input.type = input.type === "password" ? "text" : "password";
  }
}

async function handleLogin(e) {
  e.preventDefault();

  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const alertBox = document.getElementById("login-alert");
  const btnSubmit = document.getElementById("btnLoginSubmit");
  const btnText = document.getElementById("btnLoginText");
  const btnSpinner = document.getElementById("btnLoginSpinner");

  alertBox.classList.add("d-none");
  alertBox.textContent = "";

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (!email || !password) {
    alertBox.textContent = "Por favor ingresa tu correo y contraseña.";
    alertBox.classList.remove("d-none");
    return;
  }

  btnSubmit.disabled = true;
  btnText.classList.add("d-none");
  btnSpinner.classList.remove("d-none");

  try {
    const data = await API.post("/api/auth/login", { email, password });

    if (data.success && data.token && data.user) {
      Auth.setSession(data.token, data.user);
      showToast("¡Bienvenido! Redirigiendo...", "success");

      setTimeout(() => {
        if (data.user.rol === "asistente") {
          window.location.href = "/pages/asistente/dashboard.html";
        } else {
          window.location.href = "/pages/familiar/dashboard.html";
        }
      }, 600);
    } else {
      alertBox.textContent = data.message || data.msg || "Credenciales incorrectas.";
      alertBox.classList.remove("d-none");
    }
  } catch (error) {
    alertBox.textContent = error.data?.message || error.message || "Error al conectar con el servidor.";
    alertBox.classList.remove("d-none");
  } finally {
    btnSubmit.disabled = false;
    btnText.classList.remove("d-none");
    btnSpinner.classList.add("d-none");
  }
}
