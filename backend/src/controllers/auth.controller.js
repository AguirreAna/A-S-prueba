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
    const nombre = (req.body.nombre || req.body.name || "").trim();
    const apellido = (req.body.apellido || req.body.surname || "").trim();
    const email = (req.body.email || req.body.correo || "").toLowerCase().trim();
    const password = req.body.password || req.body.contrasena || "";
    const confirmPassword = req.body.confirmPassword || req.body.confirmarContrasena || password;
    const rol = (req.body.rol || req.body.role || "familiar").toLowerCase().trim();
    const telefono = (req.body.telefono || req.body.phone || req.body.matricula || "").trim();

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

    const rolNormalizado = rol === "terapeuta" ? "asistente" : (rol || "familiar");
    if (!["asistente", "familiar", "admin"].includes(rolNormalizado)) {
      return res.status(400).json({
        success: false,
        message: "Rol inválido. Los roles permitidos son 'asistente' o 'familiar'."
      });
    }

    // 2. Verificar existencia de email
    const emailExistente = await User.findOne({ where: { email } });
    if (emailExistente) {
      return res.status(400).json({
        success: false,
        msg: "El email ya está registrado",
        message: "El correo electrónico ya se encuentra registrado en el sistema."
      });
    }

    // 3. Crear usuario
    const nuevoUsuario = await User.create({
      nombre,
      apellido,
      email,
      password, // Hasheado automáticamente por el hook beforeCreate
      rol: rolNormalizado
    });

    // 4. Crear perfil asociado según el rol
    if (rolNormalizado === "asistente") {
      await Asistente.create({
        usuario_id: nuevoUsuario.id,
        telefono: telefono || null,
        descripcion: "Asistente Sanitario profesional",
        biografia: "Cuidados dedicados y profesionales.",
        disponible: true
      });
    } else if (rolNormalizado === "familiar") {
      await Familiar.create({
        usuario_id: nuevoUsuario.id,
        telefono: telefono || null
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

    // 6. Generar JWT
    const token = generarToken(usuarioCompleto);

    return res.status(201).json({
      success: true,
      message: "Usuario registrado exitosamente.",
      token,
      user: usuarioCompleto,
      redirectUrl: rolNormalizado === "asistente" ? "/asistente/dashboard" : "/familiar/dashboard"
    });
  } catch (error) {
    console.error("Error en registro:", error);
    return res.status(500).json({
      success: false,
      message: "Error interno del servidor al procesar el registro.",
      error: error.message
    });
  }
};

// Inicio de sesión (Login unificado)
export const login = async (req, res) => {
  try {
    const email = (req.body.email || req.body.correo || "").toLowerCase().trim();
    const password = req.body.password || req.body.contrasena || "";

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Por favor ingresa tu correo electrónico y contraseña."
      });
    }

    // 1. Buscar usuario por email
    const user = await User.findOne({
      where: { email },
      include: [
        { model: Asistente, as: "asistente" },
        { model: Familiar, as: "familiar" }
      ]
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas. Usuario no encontrado."
      });
    }

    // 2. Validar contraseña cifrada
    const passwordValido = await user.validarPassword(password);
    if (!passwordValido) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas. Contraseña incorrecta."
      });
    }

    // 3. Generar token JWT
    const token = generarToken(user);

    // Preparar objeto de respuesta seguro
    const userResponse = {
      id: user.id,
      nombre: user.nombre,
      apellido: user.apellido,
      email: user.email,
      rol: user.rol,
      activo: user.activo,
      asistente: user.asistente,
      familiar: user.familiar
    };

    return res.status(200).json({
      success: true,
      message: "Inicio de sesión exitoso.",
      token,
      user: userResponse,
      redirectUrl: user.rol === "asistente" ? "/asistente/dashboard" : "/familiar/dashboard"
    });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({
      success: false,
      message: "Error interno del servidor al iniciar sesión.",
      error: error.message
    });
  }
};

// Obtener información del usuario autenticado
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

    return res.status(200).json({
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
