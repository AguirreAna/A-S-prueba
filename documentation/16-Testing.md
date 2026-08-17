# 16 — Pruebas y Testing Automatizado

La plataforma incluye una suite completa de pruebas de integración en `backend/tests/api.test.js`.

## Ejecución de Pruebas
```bash
npm test
# o directamente:
node backend/tests/api.test.js
```

## Cobertura de Pruebas (21 Casos de Prueba)
- [x] Registro de Asistente Sanitario con teléfono obligatorio.
- [x] Registro de Familiar sin obligatoriedad de teléfono.
- [x] Rechazo de email duplicado.
- [x] Login correcto y generación de token JWT con rol.
- [x] Rechazo de login con contraseña incorrecta.
- [x] Control de acceso RBAC (Familiar bloqueado con 403 al acceder a endpoints de Asistente).
- [x] Bloqueo 401 sin token en rutas privadas.
- [x] Listado de asistentes con filtros de especialidad y valoración.
- [x] Consulta de asistentes disponibles en tiempo real.
- [x] Creación de solicitud de servicio en estado `'pendiente'`.
- [x] Aceptación y finalización del servicio por parte del asistente.
- [x] Emisión de valoración (1 a 5 estrellas) de servicio completado.
- [x] Prevención de valoraciones duplicadas para el mismo servicio.
- [x] Chat: creación de conversación, mensajes de texto, multimedia y ubicación.
- [x] Eliminación lógica de mensaje propio.
- [x] Generación y marcado de notificaciones leídas.
