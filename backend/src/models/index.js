import { User } from "./model.user.js";
import { Asistente } from "./model.asistente.js";
import { Familiar } from "./model.familiar.js";
import { Especializacion, AsistenteEspecializacion } from "./model.especializacion.js";
import { Disponibilidad } from "./model.disponibilidad.js";
import { Servicio } from "./model.servicio.js";
import { Valoracion } from "./model.valoracion.js";
import { Notificacion } from "./model.notificacion.js";
import { Conversacion } from "./model.conversacion.js";
import { MensajeSQL } from "./model.mensaje.sql.js";
import { MensajeMongo } from "./mongo/Mensaje.model.js";

// ==========================================
// DEFINICIÓN DE RELACIONES SEQUELIZE (MySQL)
// ==========================================

// 1. Usuario 1:1 Asistente
User.hasOne(Asistente, { foreignKey: "usuario_id", as: "asistente", onDelete: "CASCADE" });
Asistente.belongsTo(User, { foreignKey: "usuario_id", as: "usuario" });

// 2. Usuario 1:1 Familiar
User.hasOne(Familiar, { foreignKey: "usuario_id", as: "familiar", onDelete: "CASCADE" });
Familiar.belongsTo(User, { foreignKey: "usuario_id", as: "usuario" });

// 3. Asistente N:M Especializacion (vía AsistenteEspecializacion)
Asistente.belongsToMany(Especializacion, {
  through: { model: AsistenteEspecializacion, unique: false },
  foreignKey: "asistente_id",
  otherKey: "especializacion_id",
  as: "especializaciones"
});
Especializacion.belongsToMany(Asistente, {
  through: { model: AsistenteEspecializacion, unique: false },
  foreignKey: "especializacion_id",
  otherKey: "asistente_id",
  as: "asistentes"
});

// 4. Asistente 1:N Disponibilidad
Asistente.hasMany(Disponibilidad, { foreignKey: "asistente_id", as: "disponibilidades", onDelete: "CASCADE" });
Disponibilidad.belongsTo(Asistente, { foreignKey: "asistente_id", as: "asistente" });

// 5. Asistente y Familiar con Servicios
Asistente.hasMany(Servicio, { foreignKey: "asistente_id", as: "servicios", onDelete: "CASCADE" });
Servicio.belongsTo(Asistente, { foreignKey: "asistente_id", as: "asistente" });

Familiar.hasMany(Servicio, { foreignKey: "familiar_id", as: "servicios", onDelete: "CASCADE" });
Servicio.belongsTo(Familiar, { foreignKey: "familiar_id", as: "familiar" });

// 6. Servicio 1:0..1 Valoracion
Servicio.hasOne(Valoracion, { foreignKey: "servicio_id", as: "valoracion", onDelete: "CASCADE" });
Valoracion.belongsTo(Servicio, { foreignKey: "servicio_id", as: "servicio" });

// Asistente y Familiar con Valoraciones
Asistente.hasMany(Valoracion, { foreignKey: "asistente_id", as: "valoraciones", onDelete: "CASCADE" });
Valoracion.belongsTo(Asistente, { foreignKey: "asistente_id", as: "asistente" });

Familiar.hasMany(Valoracion, { foreignKey: "familiar_id", as: "valoraciones", onDelete: "CASCADE" });
Valoracion.belongsTo(Familiar, { foreignKey: "familiar_id", as: "familiar" });

// 7. Usuario 1:N Notificaciones
User.hasMany(Notificacion, { foreignKey: "usuario_id", as: "notificaciones", onDelete: "CASCADE" });
Notificacion.belongsTo(User, { foreignKey: "usuario_id", as: "usuario" });

// 8. Conversaciones y Usuarios
Conversacion.belongsTo(User, { foreignKey: "familiar_usuario_id", as: "familiarUsuario" });
Conversacion.belongsTo(User, { foreignKey: "asistente_usuario_id", as: "asistenteUsuario" });

// 9. Conversacion 1:N MensajesSQL
Conversacion.hasMany(MensajeSQL, { foreignKey: "conversacion_id", as: "mensajes", onDelete: "CASCADE" });
MensajeSQL.belongsTo(Conversacion, { foreignKey: "conversacion_id", as: "conversacion" });
MensajeSQL.belongsTo(User, { foreignKey: "emisor_id", as: "emisor" });

export {
  User,
  Asistente,
  Familiar,
  Especializacion,
  AsistenteEspecializacion,
  Disponibilidad,
  Servicio,
  Valoracion,
  Notificacion,
  Conversacion,
  MensajeSQL,
  MensajeMongo
};

export default {
  User,
  Asistente,
  Familiar,
  Especializacion,
  AsistenteEspecializacion,
  Disponibilidad,
  Servicio,
  Valoracion,
  Notificacion,
  Conversacion,
  MensajeSQL,
  MensajeMongo
};
