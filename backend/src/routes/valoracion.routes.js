import { Router } from "express";
import {
  crearValoracion,
  listarPorAsistente
} from "../controllers/valoracion.controller.js";
import { verificarToken, verificarRol } from "../middlewares/auth.middleware.js";

const router = Router();

// Crear valoración (solo familiar)
router.post("/", verificarToken, verificarRol("familiar"), crearValoracion);

// Listar valoraciones de un asistente
router.get("/asistente/:id", listarPorAsistente);

export default router;
