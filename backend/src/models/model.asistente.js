import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Asistente = sequelize.define(
  "Asistente",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: "usuarios",
        key: "id"
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE"
    },
    telefono: {
      type: DataTypes.STRING(30),
      allowNull: true
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    biografia: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    foto: {
      type: DataTypes.STRING(255),
      allowNull: true,
      defaultValue: "/assets/default-avatar.png"
    },
    cv: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    experiencia: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    anios_experiencia: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    servicios_ofrecidos: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    tarifa_hora: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0.00
    },
    disponible: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    valoracion_promedio: {
      type: DataTypes.DECIMAL(3, 2),
      defaultValue: 5.00
    },
    total_valoraciones: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  },
  {
    tableName: "asistentes",
    timestamps: true
  }
);

export default Asistente;
