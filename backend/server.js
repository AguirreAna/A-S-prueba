import http from "http";
import app from "./app.js";
import { config } from "./src/config/config.js";
import { connectMySQL } from "./src/config/database.js";
import { connectMongoDB } from "./src/config/mongo.js";
import { initSocketIO } from "./src/sockets/chat.socket.js";
import models from "./src/models/index.js";

const startServer = async () => {
  try {
    console.log("🚀 Iniciando Plataforma de Asistencia Sanitaria...");

    // 1. Conectar y sincronizar Base Relacional (MySQL / Sequelize)
    const sequelizeInstance = await connectMySQL();
    await sequelizeInstance.sync({ alter: true });
    console.log("✅ Tablas y modelos relacionales sincronizados correctamente.");

    // 2. Conectar Base NoSQL (MongoDB / Mongoose)
    await connectMongoDB();

    // 3. Crear Servidor HTTP e integrar WebSockets
    const server = http.createServer(app);
    initSocketIO(server);
    console.log("✅ Servidor Socket.IO inicializado.");

    // 4. Iniciar escucha
    server.listen(config.port, () => {
      console.log(`\n======================================================`);
      console.log(`  🏥 SERVIDOR ACTIVO EN: http://localhost:${config.port}`);
      console.log(`  🌐 Frontend disponible en: http://localhost:${config.port}/pages/index.html`);
      console.log(`  📡 API Healthcheck: http://localhost:${config.port}/api/health`);
      console.log(`======================================================\n`);
    });
  } catch (error) {
    console.error("❌ Error crítico al iniciar el servidor:", error);
    process.exit(1);
  }
};

startServer();
