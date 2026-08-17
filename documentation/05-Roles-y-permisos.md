# 05 — Roles y Permisos (RBAC)

La plataforma implementa Control de Acceso Basado en Roles (**RBAC** — *Role-Based Access Control*).

## Matriz de Roles y Permisos

| Funcionalidad | Visitante (Público) | Asistente Sanitario | Familiar / Tutor | Administrador |
| :--- | :---: | :---: | :---: | :---: |
| Ver Landing Page | ✅ | ✅ | ✅ | ✅ |
| Consulta Pública / FAQ | ✅ | ✅ | ✅ | ✅ |
| Registro e Inicio de Sesión | ✅ | ✅ | ✅ | ✅ |
| Editar Perfil Profesional (Tarifas, CV) | ❌ | ✅ | ❌ | ✅ |
| Configurar Horarios y Disponibilidad | ❌ | ✅ | ❌ | ✅ |
| Aceptar / Rechazar Solicitudes | ❌ | ✅ | ❌ | ✅ |
| Finalizar Servicio Prestado | ❌ | ✅ | ❌ | ✅ |
| Buscar Asistentes y Ver Perfiles | ✅ | ✅ | ✅ | ✅ |
| Solicitar Servicio a Domicilio | ❌ | ❌ | ✅ | ✅ |
| Cancelar Solicitud Pendiente | ❌ | ❌ | ✅ | ✅ |
| Emitir Valoración (1 a 5 estrellas) | ❌ | ❌ | ✅ | ✅ |
| Chatear con la Contraparte | ❌ | ✅ | ✅ | ✅ |
| Eliminar Mensajes Propios | ❌ | ✅ | ✅ | ✅ |

## Middleware `verificarRol`
```javascript
// Ejemplo de uso en rutas:
router.put("/perfil", verificarToken, verificarRol("asistente"), actualizarPerfil);
router.post("/servicios", verificarToken, verificarRol("familiar"), crearSolicitud);
```
Si un usuario con rol `familiar` intenta ejecutar una ruta protegida con `verificarRol("asistente")`, el servidor devuelve un código `403 Forbidden` inmediatamente, impidiendo vulnerabilidades directas de frontend.
