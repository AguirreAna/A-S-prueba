import { Router } from "express";
import {
  listarAsistentes,
  obtenerAsistentePorId
} from "../controllers/asistente.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Endpoints heredados para compatibilidad
router.get("/", verificarToken, listarAsistentes);
router.get("/:id", verificarToken, obtenerAsistentePorId);

export default router;
