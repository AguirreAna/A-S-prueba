import { Router } from "express";
import { register, login, getMe } from "../controllers/auth.controller.js";
import { verificarToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas de autenticación
router.post("/register", register);
router.post("/login", login);

// Ruta protegida para consultar usuario actual
router.get("/me", verificarToken, getMe);

export default router;
