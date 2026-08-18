# 03 — Estructura del Proyecto

El proyecto está organizado en una estructura limpia y escalable:

```text
A-S-prueba/
├── backend/
│   ├── app.js                   # Configuración de Express, middlewares y rutas
│   ├── server.js                # Inicialización HTTP, Socket.IO y bases de datos
│   ├── seed.js                  # Script de seed raíz compatible
│   ├── src/
│   │   ├── config/
│   │   │   ├── config.js        # Variables de entorno centralizadas (dotenv)
│   │   │   ├── database.js      # Conexión Sequelize MySQL + fallback
│   │   │   └── mongo.js         # Conexión Mongoose MongoDB
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── asistente.controller.js
│   │   │   ├── familiar.controller.js
│   │   │   ├── servicio.controller.js
│   │   │   ├── valoracion.controller.js
│   │   │   ├── notificacion.controller.js
│   │   │   ├── chat.controller.js
│   │   │   └── especializacion.controller.js
│   │   ├── database/
│   │   │   └── seed.js          # Poblador de datos de prueba con usuarios y servicios
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js   # JWT verification & RBAC role guards
│   │   │   ├── upload.middleware.js # Multer multipart file upload
│   │   │   └── error.middleware.js  # Global error handler & 404
│   │   ├── models/
│   │   │   ├── index.js             # Asociaciones y relaciones Sequelize
│   │   │   ├── model.user.js
│   │   │   ├── model.asistente.js
│   │   │   ├── model.familiar.js
│   │   │   ├── model.especializacion.js
│   │   │   ├── model.disponibilidad.js
│   │   │   ├── model.servicio.js
│   │   │   ├── model.valoracion.js
│   │   │   ├── model.notificacion.js
│   │   │   ├── model.conversacion.js
│   │   │   ├── model.mensaje.sql.js
│   │   │   └── mongo/
│   │   │       └── Mensaje.model.js # Esquema Mongoose para chat NoSQL
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── asistente.routes.js
│   │   │   ├── familiar.routes.js
│   │   │   ├── servicio.routes.js
│   │   │   ├── valoracion.routes.js
│   │   │   ├── notificacion.routes.js
│   │   │   ├── chat.routes.js
│   │   │   └── especializacion.routes.js
│   │   └── sockets/
│   │       └── chat.socket.js   # Manejador de eventos Socket.IO
│   └── tests/
│       └── api.test.js          # Suite de pruebas automatizadas integrales
│
├── frontend/
│   ├── assets/                  # Imágenes e íconos SVG por defecto
│   ├── css/
│   │   ├── main.css             # Sistema de diseño, tokens, chat y badges
│   │   ├── inicio.css
│   │   ├── contactos.css
│   │   └── informacion.css
│   ├── js/
│   │   ├── api.js               # Cliente HTTP con interceptor JWT y toasts
│   │   ├── auth.js              # Manejo de sesión y guardas de rol
│   │   ├── navbar.js            # Renderizado dinámico de la barra de navegación
│   │   └── login.js
│   └── pages/
│       ├── index.html           # Landing pública con asistentes destacados
│       ├── consulta.html        # Chat público de orientación y FAQ
│       ├── login.html           # Inicio de sesión unificado con redirección
│       ├── registrar.html       # Selector de rol y formularios dinámicos
│       ├── informacion.html     # Preguntas frecuentes y guía
│       ├── contacto.html        # Formulario de contacto
│       ├── asistente/
│       │   ├── dashboard.html   # Panel de métricas y switch de disponibilidad
│       │   ├── perfil.html      # Edición de perfil profesional, foto y CV
│       │   ├── disponibilidad.html # Horarios semanales
│       │   ├── servicios.html   # Bandeja de solicitudes
│       │   ├── mensajes.html    # Chat en tiempo real con familias
│       │   └── notificaciones.html
│       └── familiar/
│           ├── dashboard.html   # Panel de familiar y accesos rápidos
│           ├── asistentes.html  # Directorio con filtros
│           ├── asistente-detalle.html # Perfil público y solicitud de turno
│           ├── servicios.html   # Historial y calificación (1-5 estrellas)
│           ├── mensajes.html    # Chat con asistentes
│           ├── notificaciones.html
│           └── perfil.html      # Datos de contacto y notas médicas
│
├── documentation/               # 19 archivos de documentación para Obsidian
├── thunder-tests/               # Colección Thunder Client para VS Code
├── uploads/                     # Directorio de subidas (fotos, CVs, audios)
├── .env.example
├── .gitignore
├── package.json
└── README.md
```
