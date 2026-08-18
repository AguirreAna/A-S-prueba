import { Router } from "express";
import {
  listarAsistentes,
  obtenerDisponibles,
  obtenerAsistentePorId,
  obtenerMiPerfil,
  actualizarPerfil,
  obtenerDisponibilidad,
  actualizarDisponibilidad,
  toggleDisponibilidad
} from "../controllers/asistente.controller.js";
import { verificarToken, verificarRol } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

// Rutas públicas
router.get("/", listarAsistentes);
router.get("/disponibles", obtenerDisponibles);

// Rutas privadas del asistente (requieren token y rol 'asistente')
router.get("/perfil/mi-perfil", verificarToken, verificarRol("asistente"), obtenerMiPerfil);
router.put(
  "/perfil",
  verificarToken,
  verificarRol("asistente"),
  upload.fields([
    { name: "foto", maxCount: 1 },
    { name: "cv", maxCount: 1 }
  ]),
  actualizarPerfil
);

router.get("/disponibilidad", verificarToken, obtenerDisponibilidad);
router.put("/disponibilidad", verificarToken, verificarRol("asistente"), actualizarDisponibilidad);
router.patch("/toggle-disponibilidad", verificarToken, verificarRol("asistente"), toggleDisponibilidad);

// Detalle por ID (público o autenticado)
router.get("/:id", obtenerAsistentePorId);
router.get("/:id/disponibilidad", obtenerDisponibilidad);

export default router;
