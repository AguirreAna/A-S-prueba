import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// Rutas
import authRoutes from "./src/routes/auth.routes.js";
import asistenteRoutes from "./src/routes/asistente.routes.js";
import cuidadorRoutes from "./src/routes/cuidador.routes.js";
import familiarRoutes from "./src/routes/familiar.routes.js";
import servicioRoutes from "./src/routes/servicio.routes.js";
import valoracionRoutes from "./src/routes/valoracion.routes.js";
import notificacionRoutes from "./src/routes/notificacion.routes.js";
import chatRoutes from "./src/routes/chat.routes.js";
import especializacionRoutes from "./src/routes/especializacion.routes.js";

// Middlewares globales
import { errorHandler, notFoundHandler } from "./src/middlewares/error.middleware.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// 1. Configuración de middlewares base
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

// 2. Servir archivos estáticos de subidas (uploads)
const uploadPath = path.resolve(__dirname, "../uploads");
app.use("/uploads", express.static(uploadPath));

// 3. Servir frontend completo y build de React
const frontendPath = path.resolve(__dirname, "../frontend");
const reactDistPath = path.resolve(__dirname, "../frontend/dist");

app.use(express.static(reactDistPath));
app.use(express.static(frontendPath));

// 4. Rutas principales de la API REST (compatibles con prefijo /api y rutas legacy)
app.use("/api/auth", authRoutes);
app.use("/auth", authRoutes);

app.use("/api/asistentes", asistenteRoutes);
app.use("/asistentes", asistenteRoutes);
app.use("/cuidadores", cuidadorRoutes);

app.use("/api/familiares", familiarRoutes);
app.use("/familiares", familiarRoutes);

app.use("/api/servicios", servicioRoutes);
app.use("/servicios", servicioRoutes);

app.use("/api/valoraciones", valoracionRoutes);
app.use("/valoraciones", valoracionRoutes);

app.use("/api/notificaciones", notificacionRoutes);
app.use("/notificaciones", notificacionRoutes);

app.use("/api/chat", chatRoutes);
app.use("/chat", chatRoutes);
app.use("/api", chatRoutes); // Permite /api/conversaciones y /api/mensajes

app.use("/api/especializaciones", especializacionRoutes);
app.use("/especializaciones", especializacionRoutes);

// 5. Ruta de estado del servidor
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Servidor de Asistencia Sanitaria funcionando correctamente",
    timestamp: new Date().toISOString()
  });
});

// 6. SPA fallback para React Router (si no es una ruta de API)
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api") || req.path.startsWith("/uploads") || req.path.startsWith("/socket.io")) {
    return next();
  }
  // Si existe el build de React, enviar index.html de React
  const reactIndex = path.join(reactDistPath, "index.html");
  res.sendFile(reactIndex, (err) => {
    if (err) {
      res.sendFile(path.join(frontendPath, "pages/index.html"));
    }
  });
});

// 7. Manejo de rutas no encontradas de API y errores
app.use((req, res, next) => {
  if (req.path.startsWith("/api") || req.path.startsWith("/auth") || req.path.startsWith("/cuidadores")) {
    return notFoundHandler(req, res, next);
  }
  next();
});
app.use(errorHandler);

export default app;
