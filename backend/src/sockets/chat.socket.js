import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

let io = null;

export const initSocketIO = (httpServer) => {
  if (io) return io;

  io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE"]
    }
  });

  // Middleware de autenticación para WebSockets
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization;
    if (token) {
      try {
        const cleanToken = token.startsWith("Bearer ") ? token.slice(7).trim() : token.trim();
        const decoded = jwt.verify(cleanToken, config.jwtSecret);
        socket.user = decoded;
      } catch (err) {
        console.warn("Socket auth token inválido:", err.message);
      }
    }
    next();
  });

  io.on("connection", (socket) => {
    if (socket.user) {
      // Unir socket a sala privada del usuario para notificaciones instantáneas
      socket.join(`user_${socket.user.id}`);
      console.log(`🔌 Usuario conectado a Socket: ${socket.user.nombre || socket.user.email} (ID: ${socket.user.id})`);
    } else {
      console.log(`🔌 Conexión anónima de Socket: ${socket.id}`);
    }

    // Unirse a la sala de una conversación específica
    socket.on("join_chat", ({ conversacionId }) => {
      if (conversacionId) {
        socket.join(`conv_${conversacionId}`);
        console.log(`💬 Socket ${socket.id} se unió a conv_${conversacionId}`);
      }
    });

    // Salir de la sala de conversación
    socket.on("leave_chat", ({ conversacionId }) => {
      if (conversacionId) {
        socket.leave(`conv_${conversacionId}`);
      }
    });

    // Indicador de escritura
    socket.on("typing", ({ conversacionId, nombre }) => {
      socket.to(`conv_${conversacionId}`).emit("user_typing", {
        conversacionId,
        nombre: nombre || socket.user?.nombre || "El otro usuario"
      });
    });

    socket.on("stop_typing", ({ conversacionId }) => {
      socket.to(`conv_${conversacionId}`).emit("user_stop_typing", {
        conversacionId
      });
    });

    socket.on("disconnect", () => {
      // Desconectado
    });
  });

  return io;
};

export const initChatSocket = initSocketIO;
export const getSocketIO = () => io;
export const getIO = getSocketIO;

export default {
  initSocketIO,
  initChatSocket,
  getSocketIO,
  getIO
};
