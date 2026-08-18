# 19 — Próximas Mejoras y Escalabilidad

La arquitectura actual fue diseñada de forma modular y extensible, facilitando la incorporación de nuevas funciones en futuras iteraciones:

## 1. Nuevos Roles Sanitarios
- Incorporación de roles especializados como: `medico`, `psicologo`, `nutricionista`, `terapeuta_ocupacional` e `institucion_geriatrica`.
- Gracias al middleware `verificarRol(...roles)`, añadir nuevos permisos solo requiere registrar el nuevo rol en el enum de `User`.

## 2. Panel Administrativo Completo (`/admin`)
- Moderación de perfiles y verificación de títulos universitarios/matrículas.
- Gestión de denuncias y revisión de reseñas.
- Métricas globales de atención sanitaria regional.

## 3. Integración de Pasarela de Pagos (Stripe / Mercado Pago)
- Pagos seguros en custodia (*escrow*), liberando el pago al asistente una vez que el familiar marca el servicio como `finalizado`.

## 4. Asistente Inteligente con IA (LLM / RAG)
- Conexión del canal público `/consulta` con un agente médico entrenado en triage y primeros auxilios para adultos mayores.
