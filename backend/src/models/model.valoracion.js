import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Valoracion = sequelize.define(
  "Valoracion",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    servicio_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true, // Una valoración por servicio finalizado
      references: {
        model: "servicios",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    familiar_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "familiares",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    asistente_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "asistentes",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    puntuacion: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5
      }
    },
    comentario: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    tableName: "valoraciones",
    timestamps: true
  }
);

export default Valoracion;
