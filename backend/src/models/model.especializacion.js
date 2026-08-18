import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const Especializacion = sequelize.define(
  "Especializacion",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    descripcion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    icono: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: "bi-heart-pulse"
    }
  },
  {
    tableName: "especializaciones",
    timestamps: false
  }
);

// Tabla intermedia AsistenteEspecializacion con nombre de índice corto para MySQL (< 64 chars)
export const AsistenteEspecializacion = sequelize.define(
  "AsistenteEspecializacion",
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
    especializacion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "especializaciones",
        key: "id"
      },
      onDelete: "CASCADE"
    }
  },
  {
    tableName: "asistente_especializaciones",
    timestamps: false,
    indexes: [
      {
        name: "ast_esp_uq",
        unique: true,
        fields: ["asistente_id", "especializacion_id"]
      }
    ]
  }
);

export default Especializacion;
