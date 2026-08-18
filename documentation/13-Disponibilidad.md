# 13 — Horarios y Disponibilidad

La plataforma gestiona la disponibilidad en dos niveles complementarios:

## 1. Estado General (`disponible: true | false`)
- Un interruptor rápido que el asistente puede activar o desactivar desde su panel principal.
- Si está en `false`, el asistente se oculta de los listados de "Disponibles Ahora".

## 2. Horarios Semanales Detallados (`tabla disponibilidades`)
- Permite configurar por día de la semana (0 = Domingo a 6 = Sábado) los rangos de atención (`hora_inicio` y `hora_fin`).

## 3. Cálculo de Disponibilidad en Backend
El endpoint `GET /api/asistentes/disponibles` evalúa en el servidor:
- Que el usuario esté activo y con `disponible = true`.
- Que el día actual (`Date.getDay()`) y la hora actual del servidor (`HH:MM`) coincidan con un rango activo en la tabla `disponibilidades`.
- No depende de validaciones del frontend, garantizando exactitud.
