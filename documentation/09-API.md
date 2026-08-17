# 09 — Especificación de Endpoints (API REST)

Todas las rutas responden en formato JSON estructurado con el formato:
```json
{
  "success": true,
  "message": "Operación realizada correctamente",
  "data": {}
}
```

## 1. Autenticación (`/api/auth`)
- `POST /register`: Registro dinámico según rol (`asistente` requiere `telefono`).
- `POST /login`: Inicio de sesión único con JWT y redirección sugerida.
- `GET /me`: Obtiene datos del usuario autenticado (requiere `Authorization: Bearer <token>`).

## 2. Asistentes Sanitarios (`/api/asistentes`)
- `GET /`: Listar asistentes con filtros (`busqueda`, `especializacion`, `disponible`, `minRating`, `page`, `limit`).
- `GET /disponibles`: Listar asistentes disponibles en tiempo real según el día y hora actual.
- `GET /:id`: Detalle público del asistente (biografía, horarios, opiniones).
- `GET /perfil/mi-perfil`: Perfil privado del asistente logueado (Rol: `asistente`).
- `PUT /perfil`: Actualización de perfil profesional, foto de avatar y CV en PDF.
- `GET /disponibilidad`: Consulta de horarios semanales.
- `PUT /disponibilidad`: Guardar matriz de horarios semanales.
- `PATCH /toggle-disponibilidad`: Switch rápido de disponibilidad (disponible / no disponible).

## 3. Familiares (`/api/familiares`)
- `GET /perfil`: Perfil del familiar logueado (Rol: `familiar`).
- `PUT /perfil`: Actualización de datos, dirección domiciliaria y notas médicas.

## 4. Servicios y Solicitudes (`/api/servicios`)
- `POST /`: Crear solicitud de asistencia (Rol: `familiar`).
- `GET /`: Listar servicios del usuario autenticado con filtros por estado.
- `GET /:id`: Detalle de servicio por ID.
- `PUT /:id/estado`: Cambiar estado (`aceptado`, `rechazado`, `en_curso`, `finalizado`, `cancelado`).

## 5. Valoraciones (`/api/valoraciones`)
- `POST /`: Crear calificación (1 a 5 estrellas + comentario) para un servicio finalizado (Rol: `familiar`).
- `GET /asistente/:id`: Listar valoraciones públicas de un profesional.

## 6. Notificaciones (`/api/notificaciones`)
- `GET /`: Listar notificaciones del usuario y conteo de no leídas.
- `PUT /:id/leida`: Marcar notificación individual como leída.
- `PUT /marcar-todas`: Marcar todas las notificaciones como leídas.

## 7. Chat y Mensajería (`/api/chat` y `/api`)
- `POST /conversaciones`: Obtener o crear conversación privada entre familiar y asistente.
- `GET /conversaciones`: Listar conversaciones del usuario autenticado.
- `GET /conversaciones/:id/mensajes`: Historial de mensajes paginado.
- `POST /mensajes`: Enviar mensaje (`TEXT`, `IMAGE`, `AUDIO`, `LOCATION`).
- `DELETE /mensajes/:id`: Eliminación lógica de mensaje propio.
- `POST /subir-archivo`: Subida de imágenes y audios para adjuntar al chat.

## 8. Especializaciones (`/api/especializaciones`)
- `GET /`: Listar catálogo de especializaciones sanitarias.
