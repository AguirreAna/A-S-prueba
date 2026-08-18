import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Disponibilidad = sequelize.define(
  "Disponibilidad",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
    dia_semana: {
      type: DataTypes.INTEGER, // 0 = Domingo, 1 = Lunes, 2 = Martes, 3 = Miércoles, 4 = Jueves, 5 = Viernes, 6 = Sábado
      allowNull: false,
      validate: {
        min: 0,
        max: 6
      }
    },
    hora_inicio: {
      type: DataTypes.STRING(5), // Formato "08:00"
      allowNull: false
    },
    hora_fin: {
      type: DataTypes.STRING(5), // Formato "12:00"
      allowNull: false
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  },
  {
    tableName: "disponibilidades",
    timestamps: true
  }
);

export default Disponibilidad;
