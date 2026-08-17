// Verificar si hay token
const token = localStorage.getItem("token");

if (!token) {
    alert("Debes iniciar sesión primero");
    window.location.href = "login.html";
}

// Cargar cuidadores
async function cargarCuidadores() {
    const res = await fetch("http://localhost:3000/cuidadores", {
        headers: {
            "Authorization": "Bearer " + token
        }
    });

    const data = await res.json();

    const contenedor = document.getElementById("cuidadores");
    contenedor.innerHTML = "";

    data.forEach(c => {
        contenedor.innerHTML += `
            <div class="col-md-4">
                <div class="card p-3 shadow-sm">
                    <h5>${c.nombre}</h5>
                    <p><strong>Teléfono:</strong> ${c.telefono}</p>
                    <p><strong>Dirección:</strong> ${c.direccion}</p>
                    <p><strong>Experiencia:</strong> ${c.experiencia}</p>
                </div>
            </div>
        `;
    });
}

// Ejecutar al cargar la página
cargarCuidadores();

// Cerrar sesión
function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}
