import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
import { User, Asistente, Familiar } from "../models/index.js";

// Generador de Token JWT
export const generarToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      rol: user.rol,
      nombre: user.nombre
    },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  );
};

// Registro de usuarios (Asistente o Familiar)
export const register = async (req, res) => {
  try {
    const { nombre, apellido, email, password, confirmPassword, rol, telefono } = req.body;

    // 1. Validaciones básicas de campos
    if (!nombre || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Nombre, email y contraseña son obligatorios."
      });
    }

    if (confirmPassword && password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Las contraseñas no coinciden."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "La contraseña debe tener al menos 6 caracteres."
      });
    }

    const rolNormalizado = (rol || "familiar").toLowerCase();
    if (!["asistente", "familiar", "admin"].includes(rolNormalizado)) {
      return res.status(400).json({
        success: false,
        message: "Rol inválido. Los roles permitidos son 'asistente' o 'familiar'."
      });
    }

    if (rolNormalizado === "asistente" && !telefono) {
      return res.status(400).json({
        success: false,
        message: "El teléfono es obligatorio para los asistentes sanitarios."
      });
    }

    // 2. Verificar existencia de email
    const emailExistente = await User.findOne({ where: { email: email.toLowerCase().trim() } });
    if (emailExistente) {
      return res.status(400).json({
        success: false,
        msg: "El email ya está registrado",
        message: "El correo electrónico ya se encuentra registrado en el sistema."
      });
    }

    // 3. Crear usuario
    const nuevoUsuario = await User.create({
      nombre: nombre.trim(),
      apellido: (apellido || "").trim(),
      email: email.toLowerCase().trim(),
      password, // Hasheado automáticamente por el hook beforeCreate
      rol: rolNormalizado
    });

    // 4. Crear perfil asociado según el rol
    if (rolNormalizado === "asistente") {
      await Asistente.create({
        usuario_id: nuevoUsuario.id,
        telefono: telefono ? telefono.trim() : null,
        descripcion: "Asistente Sanitario profesional",
        biografia: "Cuidados dedicados y profesionales.",
        disponible: true
      });
    } else if (rolNormalizado === "familiar") {
      await Familiar.create({
        usuario_id: nuevoUsuario.id,
        telefono: telefono ? telefono.trim() : null
      });
    }

    // 5. Cargar usuario con su relación
    const usuarioCompleto = await User.findByPk(nuevoUsuario.id, {
      attributes: { exclude: ["password"] },
      include: [
        { model: Asistente, as: "asistente" },
        { model: Familiar, as: "familiar" }
      ]
    });

    const token = generarToken(nuevoUsuario);

    const redirectUrl = rolNormalizado === "asistente" ? "/pages/asistente/dashboard.html" : "/pages/familiar/dashboard.html";

    return res.status(201).json({
      success: true,
      msg: "Usuario registrado correctamente",
      message: "Usuario registrado correctamente",
      token,
      user: usuarioCompleto,
      redirectUrl
    });
  } catch (error) {
    console.error("Error en registro:", error);
    return res.status(500).json({
      success: false,
      message: "Error al registrar el usuario.",
      error: error.message
    });
  }
};

// Login de usuarios
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        msg: "Email y contraseña requeridos",
        message: "Debe proporcionar su correo electrónico y contraseña."
      });
    }

    // 1. Buscar usuario
    const user = await User.findOne({
      where: { email: email.toLowerCase().trim() },
      include: [
        { model: Asistente, as: "asistente" },
        { model: Familiar, as: "familiar" }
      ]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "Usuario no encontrado",
        message: "No existe una cuenta registrada con este correo electrónico."
      });
    }

    if (!user.activo) {
      return res.status(403).json({
        success: false,
        msg: "Cuenta inactiva",
        message: "Esta cuenta ha sido desactivada. Por favor contacte al soporte."
      });
    }

    // 2. Validar contraseña
    const esPasswordValido = await user.validarPassword(password);
    if (!esPasswordValido) {
      return res.status(401).json({
        success: false,
        msg: "Contraseña incorrecta",
        message: "La contraseña ingresada es incorrecta."
      });
    }

    // 3. Generar Token
    const token = generarToken(user);

    const redirectUrl = user.rol === "asistente" ? "/pages/asistente/dashboard.html" : "/pages/familiar/dashboard.html";

    const userSanitized = {
      id: user.id,
      nombre: user.nombre,
      apellido: user.apellido,
      email: user.email,
      rol: user.rol,
      asistente: user.asistente,
      familiar: user.familiar
    };

    return res.json({
      success: true,
      msg: "Login exitoso",
      message: "Inicio de sesión exitoso.",
      token,
      user: userSanitized,
      redirectUrl
    });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({
      success: false,
      message: "Error durante el inicio de sesión.",
      error: error.message
    });
  }
};

// Obtener datos del usuario autenticado actual (/api/auth/me)
export const getMe = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
      include: [
        { model: Asistente, as: "asistente" },
        { model: Familiar, as: "familiar" }
      ]
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Usuario no encontrado."
      });
    }

    return res.json({
      success: true,
      user
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener perfil.",
      error: error.message
    });
  }
};

export default {
  register,
  login,
  getMe,
  generarToken
};
