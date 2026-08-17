# 08 — Relaciones y Asociaciones Sequelize

Las asociaciones se encuentran centralizadas en `backend/src/models/index.js`.

## 1. Usuario ↔ Asistente (1:1)
- Cada asistente corresponde a un usuario único en la tabla `usuarios`.
- `User.hasOne(Asistente, { foreignKey: 'usuario_id', as: 'asistente' })`
- `Asistente.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' })`

## 2. Usuario ↔ Familiar (1:1)
- Cada familiar corresponde a un usuario único.
- `User.hasOne(Familiar, { foreignKey: 'usuario_id', as: 'familiar' })`
- `Familiar.belongsTo(User, { foreignKey: 'usuario_id', as: 'usuario' })`

## 3. Asistente ↔ Especialización (N:M)
- Un asistente puede tener múltiples especializaciones y una especialización puede pertenecer a varios asistentes a través de la tabla intermedia `asistente_especializaciones`.
- `Asistente.belongsToMany(Especializacion, { through: AsistenteEspecializacion })`

## 4. Asistente ↔ Disponibilidad (1:N)
- Un asistente tiene horarios configurados para cada día de la semana.
- `Asistente.hasMany(Disponibilidad, { foreignKey: 'asistente_id' })`

## 5. Familiar / Asistente ↔ Servicio (1:N)
- Un familiar solicita servicios y un asistente los atiende.
- `Familiar.hasMany(Servicio)`
- `Asistente.hasMany(Servicio)`

## 6. Servicio ↔ Valoración (1:0..1)
- Un servicio completado puede recibir a lo sumo **una** valoración por parte del familiar contratante (`servicio_id` con restricción `UNIQUE`).
- `Servicio.hasOne(Valoracion, { foreignKey: 'servicio_id' })`
