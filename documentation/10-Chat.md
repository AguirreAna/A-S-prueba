# 10 — Chat y Comunicación en Tiempo Real

El sistema de mensajería utiliza una combinación de **API REST**, **Socket.IO** y **Persistencia Dual (MongoDB + MySQL)**.

## Tipos de Mensajes Soportados
1. `TEXT`: Mensajes de texto convencionales.
2. `IMAGE`: Fotografía de recetas, estudios o paciente (subida con Multer a `/uploads/chat/`).
3. `AUDIO`: Nota de voz (subida con control de reproducción nativo HTML5).
4. `LOCATION`: Geolocalización segura con coordenadas y enlace directo a Google Maps.

## Eliminación Lógica de Mensajes
Cuando un usuario decide eliminar un mensaje propio:
- Se ejecuta `DELETE /api/chat/mensajes/:id`.
- Se valida en backend que `req.user.id === mensaje.emisor_id`.
- Se establece `eliminado = true` y `deletedAt = new Date()`.
- Se enmascara el contenido: en lugar del texto o multimedia, el servidor retorna:
  > *"Este mensaje fue eliminado"*
- Se emite el evento `message_deleted` por Socket.IO a todos los miembros de la sala `conv_<id>`.
