# 01 — Objetivo del Sistema

## ¿Qué es la Plataforma de Asistencia Sanitaria?
Es una plataforma web integral orientada al cuidado humanizado, profesional y transparente de **adultos mayores y personas dependientes**.

Conecta de manera directa a dos tipos de usuarios:
1. **Asistentes Sanitarios**: Profesionales de la salud, licenciados en enfermería, kinesiólogos, cuidadores geriátricos y acompañantes terapéuticos que ofrecen sus servicios, configuran sus horarios y gestionan solicitudes.
2. **Familiares / Tutores**: Personas a cargo de un ser querido que buscan cuidadores calificados, coordinan turnos, chatean en tiempo real y valoran el servicio recibido.

---

## Objetivos Clave
- **Transparencia y Confianza**: Perfiles profesionales completos con certificaciones, CV en PDF, especializaciones y valoraciones reales (1 a 5 estrellas) de otros familiares.
- **Disponibilidad en Tiempo Real**: Cálculo en backend de profesionales libres para atender urgencias o turnos programados.
- **Comunicación Multimedia Directa**: Chat en tiempo real vía WebSockets (Socket.IO) con soporte para fotos (recetas/medicación), notas de voz y ubicación en mapa.
- **Seguridad**: Control de acceso estricto basado en roles (RBAC), tokens JWT, contraseñas protegidas con `bcrypt` y validaciones en frontend y backend.
