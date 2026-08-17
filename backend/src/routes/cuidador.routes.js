import { Router } from "express";
import { listarCuidadores, agregarCuidador, eliminarCuidador } from "../controllers/cuidador.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", verificarToken, listarCuidadores);
router.post("/", verificarToken, agregarCuidador);
router.delete("/:id", verificarToken, eliminarCuidador);

export default router;
