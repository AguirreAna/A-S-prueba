import mongoose from "mongoose";
import { config } from "./config.js";

export let isMongoConnected = false;

export const connectMongoDB = async () => {
  try {
    // Intentar conectar a MongoDB
    const conn = await mongoose.connect(config.mongo.uri, {
      serverSelectionTimeoutMS: 3000, // Timeout rápido para no bloquear el inicio si Mongo está offline
    });
    isMongoConnected = true;
    console.log(`✅ Base de datos MongoDB conectada exitosamente (${conn.connection.host})`);
  } catch (error) {
    isMongoConnected = false;
    console.warn(`⚠️ No se pudo conectar a MongoDB (${error.message}).`);
    console.log("ℹ️ El sistema de mensajes operará con almacenamiento estructurado transaccional de respaldo.");
  }
};

export default mongoose;
