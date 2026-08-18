import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Conversacion = sequelize.define(
  "Conversacion",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    familiar_usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "usuarios",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    asistente_usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "usuarios",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    ultimo_mensaje: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    fecha_ultimo_mensaje: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    tableName: "conversaciones",
    timestamps: true
  }
);

export default Conversacion;
