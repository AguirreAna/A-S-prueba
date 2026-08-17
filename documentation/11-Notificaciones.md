# 11 — Sistema de Notificaciones

Las notificaciones mantienen informados a los usuarios sobre los eventos críticos del sistema.

## Eventos que Disparan Notificaciones
1. **Nueva Solicitud de Servicio**: Enviada al asistente cuando una familia solicita asistencia (`tipo: 'solicitud'`).
2. **Solicitud Aceptada / Rechazada**: Enviada al familiar cuando el asistente responde (`tipo: 'aceptado'` o `'rechazado'`).
3. **Servicio Finalizado**: Notifica al familiar que el servicio ha concluido y lo invita a valorar al profesional (`tipo: 'finalizado'`).
4. **Nueva Valoración Recibida**: Notifica al asistente con la puntuación y el comentario recibido (`tipo: 'valoracion'`).
5. **Nuevo Mensaje en el Chat**: Notifica al receptor cuando recibe un mensaje y no está en la sala activa (`tipo: 'mensaje'`).

## Interfaz y Contador de No Leídas
- El componente `navbar.js` consulta automáticamente `/api/notificaciones` al cargar y despliega una insignia roja con el número de alertas no leídas.
- Cada usuario puede marcar notificaciones individuales como leídas (`PUT /api/notificaciones/:id/leida`) o todas simultáneamente (`PUT /api/notificaciones/marcar-todas`).
