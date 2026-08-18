import { Router } from "express";
import {
  listarNotificaciones,
  marcarLeida,
  marcarTodasLeidas
} from "../controllers/notificacion.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", verificarToken, listarNotificaciones);
router.put("/:id/leida", verificarToken, marcarLeida);
router.put("/marcar-todas", verificarToken, marcarTodasLeidas);

export default router;
