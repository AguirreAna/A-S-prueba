import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar variables de entorno desde la raíz del proyecto
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  jwtSecret: process.env.JWT_SECRET || "secreto_default_asistencia_sanitaria",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "24h",
  db: {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "3306", 10),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "cuidadores_app",
    dialect: process.env.NODE_ENV === "test" ? "sqlite" : (process.env.DB_DIALECT || "mysql")
  },
  mongo: {
    uri: process.env.MONGO_URI || "mongodb://localhost:27017/cuidadores_chat"
  },
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  uploadDir: process.env.UPLOAD_DIR || "uploads"
};
