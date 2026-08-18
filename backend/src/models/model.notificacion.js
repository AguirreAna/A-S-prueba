import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Notificacion = sequelize.define(
  "Notificacion",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "usuarios",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    tipo: {
      type: DataTypes.STRING(50), // "mensaje", "solicitud", "aceptado", "rechazado", "valoracion", "sistema"
      defaultValue: "sistema"
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false
    },
    mensaje: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    leida: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    enlace: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  },
  {
    tableName: "notificaciones",
    timestamps: true,
    updatedAt: false // Solo requiere createdAt
  }
);

export default Notificacion;
