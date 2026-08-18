import { User, Familiar } from "../models/index.js";

// Obtener perfil privado del familiar
export const obtenerMiPerfil = async (req, res) => {
  try {
    const familiar = await Familiar.findOne({
      where: { usuario_id: req.user.id },
      include: [
        {
          model: User,
          as: "usuario",
          attributes: ["id", "nombre", "apellido", "email", "rol"]
        }
      ]
    });

    if (!familiar) {
      return res.status(404).json({
        success: false,
        message: "Perfil de familiar no encontrado."
      });
    }

    return res.json({
      success: true,
      data: familiar
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener perfil del familiar.",
      error: error.message
    });
  }
};

// Actualizar perfil del familiar
export const actualizarPerfil = async (req, res) => {
  try {
    const familiar = await Familiar.findOne({
      where: { usuario_id: req.user.id }
    });

    if (!familiar) {
      return res.status(404).json({
        success: false,
        message: "Perfil de familiar no encontrado."
      });
    }

    const { nombre, apellido, telefono, direccion, notas_medicas_familiar } = req.body;

    // Actualizar datos del usuario si vienen en el body
    if (nombre || apellido) {
      const user = await User.findByPk(req.user.id);
      if (nombre) user.nombre = nombre.trim();
      if (apellido) user.apellido = apellido.trim();
      await user.save();
    }

    if (telefono !== undefined) familiar.telefono = telefono;
    if (direccion !== undefined) familiar.direccion = direccion;
    if (notas_medicas_familiar !== undefined) familiar.notas_medicas_familiar = notas_medicas_familiar;

    if (req.file) {
      familiar.foto = `/uploads/photos/${req.file.filename}`;
    }

    await familiar.save();

    const perfilActualizado = await Familiar.findByPk(familiar.id, {
      include: [
        {
          model: User,
          as: "usuario",
          attributes: ["id", "nombre", "apellido", "email", "rol"]
        }
      ]
    });

    return res.json({
      success: true,
      message: "Perfil actualizado correctamente.",
      data: perfilActualizado
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al actualizar perfil del familiar.",
      error: error.message
    });
  }
};

export default {
  obtenerMiPerfil,
  actualizarPerfil
};
