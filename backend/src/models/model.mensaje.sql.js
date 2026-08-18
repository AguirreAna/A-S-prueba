import { DataTypes } from "sequelize";
import { sequelize } from "../config/database.js";

export const MensajeSQL = sequelize.define(
  "MensajeSQL",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    conversacion_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "conversaciones",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    emisor_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "usuarios",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    tipo: {
      type: DataTypes.ENUM("TEXT", "IMAGE", "AUDIO", "LOCATION"),
      defaultValue: "TEXT"
    },
    contenido: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    archivo_url: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    archivo_nombre: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    archivo_tipo: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    archivo_tamano: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    ubicacion_lat: {
      type: DataTypes.DECIMAL(10, 8),
      allowNull: true
    },
    ubicacion_lng: {
      type: DataTypes.DECIMAL(11, 8),
      allowNull: true
    },
    ubicacion_direccion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    leido: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    eliminado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true
    }
  },
  {
    tableName: "mensajes",
    timestamps: true
  }
);

export default MensajeSQL;
