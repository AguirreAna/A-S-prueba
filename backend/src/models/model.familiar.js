import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Familiar = sequelize.define(
  "Familiar",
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
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    foto: {
      type: DataTypes.STRING(255),
      allowNull: true,
      defaultValue: "/assets/default-avatar.png"
    },
    notas_medicas_familiar: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  },
  {
    tableName: "familiares",
    timestamps: true
  }
);

export default Familiar;
