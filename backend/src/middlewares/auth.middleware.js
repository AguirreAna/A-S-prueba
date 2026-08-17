import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
import { User, Asistente, Familiar } from "../models/index.js";

// Middleware para verificar la validez del token JWT
export const verificarToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"] || req.headers["Authorization"];

  if (!authHeader) {
    return res.status(401).json({
      success: false,
      msg: "Acceso denegado. Se requiere un token de autenticación.",
      message: "Acceso denegado. Se requiere un token de autenticación."
    });
  }

  try {
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : authHeader.trim();

    const decoded = jwt.verify(token, config.jwtSecret);

    // Buscar al usuario en la base de datos para verificar que siga activo
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ["password"] },
      include: [
        { model: Asistente, as: "asistente" },
        { model: Familiar, as: "familiar" }
      ]
    });

    if (!user || !user.activo) {
      return res.status(401).json({
        success: false,
        msg: "El usuario no existe o se encuentra inactivo.",
        message: "El usuario no existe o se encuentra inactivo."
      });
    }

    req.user = {
      id: user.id,
      nombre: user.nombre,
      apellido: user.apellido,
      email: user.email,
      rol: user.rol,
      asistenteId: user.asistente ? user.asistente.id : null,
      familiarId: user.familiar ? user.familiar.id : null,
      asistente: user.asistente,
      familiar: user.familiar
    };

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      msg: "Token inválido o expirado. Por favor inicie sesión nuevamente.",
      message: "Token inválido o expirado. Por favor inicie sesión nuevamente.",
      error: err.message
    });
  }
};

// Middleware para autorizar según uno o varios roles
export const verificarRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        msg: "No autenticado",
        message: "No autenticado"
      });
    }

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({
        success: false,
        msg: `Acceso restringido. Esta acción requiere uno de los siguientes roles: ${rolesPermitidos.join(", ")}`,
        message: `Acceso restringido. Esta acción requiere uno de los siguientes roles: ${rolesPermitidos.join(", ")}`
      });
    }

    next();
  };
};

// Middleware opcional (permite navegación si hay token, pero no bloquea si no lo hay)
export const opcionalToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"] || req.headers["Authorization"];
  if (!authHeader) return next();

  try {
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.slice(7).trim()
      : authHeader.trim();
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ["password"] }
    });
    if (user && user.activo) {
      req.user = user;
    }
  } catch (e) {
    // Continuar como invitado
  }
  next();
};

export default {
  verificarToken,
  verificarRol,
  opcionalToken
};
