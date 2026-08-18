import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { Server as SocketIOServer } from "socket.io";
import dotenv from "dotenv";

import app from "./backend/app.js";
import { config } from "./backend/src/config/config.js";
import { sequelize, connectMySQL } from "./backend/src/config/database.js";
import { connectMongoDB } from "./backend/src/config/mongo.js";
import { initChatSocket } from "./backend/src/sockets/chat.socket.js";
import { seedDatabase } from "./backend/src/database/seed.js";
import { User } from "./backend/src/models/index.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || config.port || 3000;

// 1. Crear servidor HTTP
const server = http.createServer(app);

// 2. Configurar WebSockets con Socket.IO
const io = new SocketIOServer(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"]
  }
});

// 3. Inicializar eventos de Socket.IO
initChatSocket(io);

// 4. Iniciar servidor y bases de datos
const startServer = async () => {
  try {
    console.log("⏳ Conectando a la base de datos...");
    await connectMySQL();

    // Sincronizar modelos
    await sequelize.sync({ alter: true });
    console.log("✅ Tablas de la base de datos sincronizadas");

    // Auto-seed si no hay usuarios
    try {
      const userCount = await User.count();
      if (userCount === 0) {
        console.log("🌱 Base de datos vacía detectada. Ejecutando seed de datos iniciales...");
        await seedDatabase();
      }
    } catch (errSeed) {
      console.warn("Nota: seed no ejecutado:", errSeed.message);
    }

    // Intentar conectar MongoDB en segundo plano
    connectMongoDB().catch(() => {});

    // Iniciar escucha HTTP
    server.listen(PORT, () => {
      console.log(`\n======================================================`);
      console.log(`🚀 SERVIDOR ACTIVO EN: http://localhost:${PORT}`);
      console.log(`🌟 FRONTEND REACT DISPONIBLE EN: http://localhost:${PORT}`);
      console.log(`🏥 VISTAS HTML ESTÁTICAS EN: http://localhost:${PORT}/pages/index.html`);
      console.log(`======================================================\n`);
    });
  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error);
    process.exit(1);
  }
};

startServer();

export { app, server, io };
