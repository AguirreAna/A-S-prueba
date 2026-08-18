# 🏥 Plataforma Integral de Asistencia Sanitaria para Adultos Mayores

Plataforma web profesional, modular, escalable y segura diseñada para coordinar servicios de asistencia sanitaria y cuidados domiciliarios para adultos mayores y personas dependientes. Conecta de forma directa y transparente a **Asistentes Sanitarios** (enfermeros, kinesiólogos, cuidadores geriátricos, acompañantes terapéuticos) con **Familiares / Tutores**.

---

## 🌟 Características Principales

### 👨‍⚕️ Para el Asistente Sanitario (`/asistente`)
- **Panel de Control**: Métricas en tiempo real de solicitudes pendientes, servicios confirmados y valoración promedio.
- **Perfil Profesional**: Foto de perfil, biografía, detalle de trayectoria, años de experiencia, tarifas por hora y carga de Currículum Vitae (CV en PDF).
- **Especializaciones**: Selección de especialidades (Geriatría, Enfermería Domiciliaria, Kinesiología, Estimulación en Alzheimer, Cuidados Paliativos, etc.).
- **Disponibilidad Horaria**: Gestión de horarios semanales día por día (Lunes a Domingo) y conmutador rápido de disponibilidad en tiempo real.
- **Bandeja de Solicitudes**: Aceptación, rechazo y finalización de servicios con notas médicas para la familia.
- **Chat Privado Multimedia**: Comunicación directa con soporte para texto, imágenes (recetas/estudios), notas de voz, ubicación en mapa y eliminación lógica de mensajes.
- **Centro de Notificaciones**: Alertas instantáneas de solicitudes, mensajes y valoraciones con contador de no leídas.

### 👨‍👩‍👧 Para el Familiar / Tutor (`/familiar`)
- **Buscador y Directorio de Asistentes**: Filtros avanzados por especialidad sanitaria, estado de disponibilidad en tiempo real y puntuación por estrellas.
- **Perfil Detallado del Profesional**: Biografía, especialidades, tarifas, disponibilidad semanal y opiniones verificadas de otras familias.
- **Solicitud de Asistencia**: Cotizador automático de turnos según horas requeridas, fecha, hora y descripción de tareas.
- **Seguimiento de Servicios**: Historial y estado en vivo (`pendiente`, `aceptado`, `en_curso`, `finalizado`, `cancelado`).
- **Sistema de Calificación**: Valoración de 1 a 5 estrellas con reseña tras finalizar el servicio (con recálculo automático de promedio en backend).
- **Perfil Familiar**: Dirección domiciliaria y notas de antecedentes médicos del paciente.

### 🌐 Vistas Públicas
- **Página de Inicio (`/`)**: Landing page moderna con presentación del servicio, estadísticas y asistentes destacados.
- **Consulta Pública (`/consulta`)**: Chat de orientación inicial y preguntas frecuentes independiente del chat privado.
- **Registro Dinámico (`/registro`)**: Selector interactivo de rol con validaciones diferenciadas.
- **Inicio de Sesión (`/login`)**: Autenticación centralizada con redirección inteligente según rol.

---

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js (ESM), Express 5.
- **Base de Datos Relacional**: MySQL / Sequelize ORM (con soporte SQLite en memoria para tests continuos).
- **Base de Datos NoSQL**: MongoDB / Mongoose ODM (para almacenamiento flexible y de alto volumen de mensajes de chat).
- **Seguridad**: JSON Web Tokens (JWT), encriptación `bcrypt` (10 rondas), control de acceso por roles (RBAC).
- **Tiempo Real**: WebSockets con Socket.IO para mensajería instantánea y notificaciones.
- **Archivos Multimedia**: Multer para subida segura de fotos, audios y documentos PDF.
- **Frontend**: HTML5 semántico, CSS3 modular (`main.css`), Bootstrap 5 y JavaScript ES6 (`api.js`, `auth.js`, `navbar.js`).

---

## 📂 Estructura del Proyecto

```text
A-S-prueba/
├── backend/
│   ├── app.js                   # Configuración Express, middlewares y rutas
│   ├── server.js                # Inicialización HTTP, Socket.IO y bases de datos
│   ├── src/
│   │   ├── config/              # database.js, mongo.js, config.js (.env)
│   │   ├── controllers/         # Controladores REST por entidad
│   │   ├── database/seed.js     # Poblador de datos de prueba
│   │   ├── middlewares/         # auth.middleware.js, upload.middleware.js, error.middleware.js
│   │   ├── models/              # Modelos Sequelize (MySQL) y Mongoose (MongoDB)
│   │   ├── routes/              # Rutas de la API REST
│   │   └── sockets/             # Manejador de WebSockets chat.socket.js
│   └── tests/api.test.js        # Suite de 21 pruebas automatizadas
├── frontend/
│   ├── assets/                  # Íconos y avatares por defecto
│   ├── css/main.css             # Sistema de diseño, tokens, chat y badges
│   ├── js/                      # api.js, auth.js, navbar.js, login.js
│   └── pages/                   # Vistas públicas, de asistente y de familiar
├── documentation/               # 19 archivos de documentación completa para Obsidian
├── thunder-tests/               # Colección completa para Thunder Client en VS Code
├── uploads/                     # Almacenamiento local de fotos, CVs y audios
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Instalación y Puesta en Marcha

### 1. Clonar el repositorio y navegar a la carpeta:
```bash
git clone https://github.com/AguirreAna/A-S-prueba.git
cd A-S-prueba
```

### 2. Instalar dependencias:
```bash
npm install
```

### 3. Configurar variables de entorno:
Crear o verificar el archivo `.env` en la raíz:
```env
PORT=3000
NODE_ENV=development
JWT_SECRET=super_secreto_asistencia_sanitaria_2026_jwt_token_key
JWT_EXPIRES_IN=24h

# MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=cuidadores_app
DB_DIALECT=mysql

# MongoDB
MONGO_URI=mongodb://localhost:27017/cuidadores_chat
```

### 4. Cargar datos de prueba (Seed):
```bash
npm run seed
```

### 5. Iniciar el servidor:
```bash
# Modo producción / estándar:
npm start

# Modo desarrollo con recarga automática:
npm run dev
```

### 6. Abrir en el navegador:
👉 **`http://localhost:3000`** o **`http://localhost:3000/pages/index.html`**

---

## 👥 Usuarios de Prueba Preconfigurados (Seed)

| Rol | Email | Contraseña | Perfil / Especialidad |
| :--- | :--- | :--- | :--- |
| **Asistente Sanitario** | `ale@gmail.com` | `123456` | Lic. Enfermería y Geriatría ($15/h) |
| **Asistente Sanitario** | `carlos.asistente@gmail.com` | `123456` | Kinesiología y Rehabilitación ($18/h) |
| **Asistente Sanitario** | `maria.asistente@gmail.com` | `123456` | Alzheimer y Estimulación ($20/h) |
| **Familiar / Tutor** | `lucas.familiar@gmail.com` | `123456` | Tutor de adulto mayor (Formosa) |
| **Familiar / Tutor** | `valentina.familiar@gmail.com` | `123456` | Familiar en búsqueda de kinesiología |
| **Administrador** | `admin@asistenciasanitaria.com` | `Admin123!` | Administrador del sistema |

---

## 🧪 Pruebas Automatizadas y Thunder Client

### Ejecutar Suite de Tests:
```bash
npm test
```
Ejecuta 21 casos de prueba cubriendo autenticación, validación de contraseñas, RBAC, servicios, valoraciones, chat multimedia, geolocalización, eliminación de mensajes y notificaciones.

### Colección Thunder Client:
Se incluye el archivo `thunder-tests/thunder-collection_asistencia-sanitaria.json` listo para importar en VS Code con todos los endpoints preconfigurados.

---

## 📚 Documentación para Obsidian

En la carpeta `documentation/` se encuentran 19 documentos detallados con diagramas de arquitectura y modelos Entidad-Relación (ERD) en formato Mermaid:
1. `01-Objetivo.md`
2. `02-Arquitectura.md`
3. `03-Estructura-del-proyecto.md`
4. `04-Autenticacion.md`
5. `05-Roles-y-permisos.md`
6. `06-Base-de-datos-MySQL.md`
7. `07-MongoDB.md`
8. `08-Relaciones.md`
9. `09-API.md`
10. `10-Chat.md`
11. `11-Notificaciones.md`
12. `12-Valoraciones.md`
13. `13-Disponibilidad.md`
14. `14-Frontend.md`
15. `15-Seguridad.md`
16. `16-Testing.md`
17. `17-Git-y-Commits.md`
18. `18-Guia-de-instalacion.md`
19. `19-Proximas-mejoras.md`
