import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Servicio = sequelize.define(
  "Servicio",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    hora: {
      type: DataTypes.STRING(5), // Formato "10:00"
      allowNull: false
    },
    duracion_horas: {
      type: DataTypes.INTEGER,
      defaultValue: 2
    },
    estado: {
      type: DataTypes.ENUM("pendiente", "aceptado", "rechazado", "en_curso", "finalizado", "cancelado"),
      defaultValue: "pendiente"
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    precio_total: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0.00
    },
    notas_asistente: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    tableName: "servicios",
    timestamps: true
  }
);

export default Servicio;
