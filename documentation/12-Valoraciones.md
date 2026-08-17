# 12 — Sistema de Valoraciones y Reseñas

Las valoraciones garantizan la transparencia y la calidad de la atención de los adultos mayores.

## Reglas de Negocio
1. **Asociación Directa a un Servicio Real**: Un familiar no puede calificar a un asistente arbitrariamente sin haber contratado y completado un servicio.
2. **Estado Obligatorio**: El servicio debe estar en estado `'finalizado'`.
3. **Unicidad**: Solo se permite 1 valoración por servicio (`servicio_id UNIQUE`).
4. **Escala**: 1 a 5 estrellas enteras + comentario descriptivo opcional.
5. **Recálculo Automático en Backend**:
   Al crearse una valoración:
   $$\text{Promedio} = \frac{\sum \text{puntuaciones}}{\text{total de valoraciones}}$$
   Se actualizan en la tabla `asistentes` los campos `valoracion_promedio` y `total_valoraciones`.
