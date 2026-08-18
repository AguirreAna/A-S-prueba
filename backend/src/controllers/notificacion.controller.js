import { Notificacion } from "../models/index.js";

// Listar notificaciones del usuario autenticado
export const listarNotificaciones = async (req, res) => {
  try {
    const notificaciones = await Notificacion.findAll({
      where: { usuario_id: req.user.id },
      order: [["createdAt", "DESC"]],
      limit: 50
    });

    const noLeidas = await Notificacion.count({
      where: {
        usuario_id: req.user.id,
        leida: false
      }
    });

    return res.json({
      success: true,
      noLeidas,
      total: notificaciones.length,
      data: notificaciones
    });
  } catch (error) {
    console.error("Error al listar notificaciones:", error);
    return res.status(500).json({
      success: false,
      message: "Error al obtener notificaciones.",
      error: error.message
    });
  }
};

// Marcar una notificación como leída
export const marcarLeida = async (req, res) => {
  try {
    const { id } = req.params;

    const notificacion = await Notificacion.findOne({
      where: {
        id,
        usuario_id: req.user.id
      }
    });

    if (!notificacion) {
      return res.status(404).json({
        success: false,
        message: "Notificación no encontrada."
      });
    }

    notificacion.leida = true;
    await notificacion.save();

    return res.json({
      success: true,
      message: "Notificación marcada como leída.",
      data: notificacion
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al actualizar la notificación.",
      error: error.message
    });
  }
};

// Marcar todas las notificaciones del usuario como leídas
export const marcarTodasLeidas = async (req, res) => {
  try {
    await Notificacion.update(
      { leida: true },
      { where: { usuario_id: req.user.id, leida: false } }
    );

    return res.json({
      success: true,
      message: "Todas las notificaciones han sido marcadas como leídas."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al actualizar notificaciones.",
      error: error.message
    });
  }
};

export default {
  listarNotificaciones,
  marcarLeida,
  marcarTodasLeidas
};
