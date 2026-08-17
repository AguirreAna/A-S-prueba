import { Router } from "express";
import {
  obtenerOCrearConversacion,
  listarConversaciones,
  listarMensajes,
  enviarMensaje,
  eliminarMensaje,
  subirArchivoChat
} from "../controllers/chat.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

// Gestión de conversaciones
router.post("/conversaciones", verificarToken, obtenerOCrearConversacion);
router.get("/conversaciones", verificarToken, listarConversaciones);

// Mensajes dentro de una conversación
router.get("/conversaciones/:id/mensajes", verificarToken, listarMensajes);
router.post("/conversaciones/:id/mensajes", verificarToken, enviarMensaje);
router.post("/mensajes", verificarToken, enviarMensaje);

// Eliminación lógica de mensaje propio
router.delete("/mensajes/:id", verificarToken, eliminarMensaje);

// Subida de archivos multimedia para el chat (imágenes, audios, documentos)
router.post(
  "/subir-archivo",
  verificarToken,
  upload.single("archivo"),
  subirArchivoChat
);

export default router;
