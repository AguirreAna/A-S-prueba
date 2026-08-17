import { Router } from "express";
import {
  crearSolicitud,
  listarServicios,
  obtenerServicioPorId,
  cambiarEstado
} from "../controllers/servicio.controller.js";
import { verificarToken, verificarRol } from "../middlewares/auth.middleware.js";

const router = Router();

// Crear solicitud de servicio (solo familiares)
router.post("/", verificarToken, verificarRol("familiar"), crearSolicitud);

// Listar servicios del usuario autenticado (familiar o asistente)
router.get("/", verificarToken, listarServicios);

// Detalle de un servicio
router.get("/:id", verificarToken, obtenerServicioPorId);

// Cambiar estado de servicio (aceptar, rechazar, finalizar, cancelar)
router.put("/:id/estado", verificarToken, cambiarEstado);

export default router;
