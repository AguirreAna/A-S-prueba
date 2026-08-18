import { Router } from "express";
import { obtenerMiPerfil, actualizarPerfil } from "../controllers/familiar.controller.js";
import { verificarToken, verificarRol } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

router.get("/perfil", verificarToken, verificarRol("familiar"), obtenerMiPerfil);
router.put("/perfil", verificarToken, verificarRol("familiar"), upload.single("foto"), actualizarPerfil);

export default router;
