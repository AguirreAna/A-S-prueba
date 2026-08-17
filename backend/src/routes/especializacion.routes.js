import { Router } from "express";
import {
  listarEspecializaciones,
  crearEspecializacion
} from "../controllers/especializacion.controller.js";
import { verificarToken, verificarRol } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", listarEspecializaciones);
router.post("/", verificarToken, verificarRol("admin"), crearEspecializacion);

export default router;
