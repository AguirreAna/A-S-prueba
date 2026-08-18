import {
  Valoracion,
  Servicio,
  Asistente,
  Familiar,
  User,
  Notificacion
} from "../models/index.js";

// Crear valoración de un servicio finalizado
export const crearValoracion = async (req, res) => {
  try {
    const { servicio_id, puntuacion, comentario } = req.body;

    if (!servicio_id || !puntuacion) {
      return res.status(400).json({
        success: false,
        message: "Debe indicar el servicio y una puntuación entre 1 y 5 estrellas."
      });
    }

    const punt = parseInt(puntuacion, 10);
    if (isNaN(punt) || punt < 1 || punt > 5) {
      return res.status(400).json({
        success: false,
        message: "La puntuación debe ser un número entero entre 1 y 5."
      });
    }

    // 1. Buscar el servicio y validar que pertenezca al usuario familiar
    const servicio = await Servicio.findByPk(servicio_id, {
      include: [
        { model: Familiar, as: "familiar" },
        { model: Asistente, as: "asistente", include: [{ model: User, as: "usuario" }] }
      ]
    });

    if (!servicio) {
      return res.status(404).json({
        success: false,
        message: "El servicio especificado no existe."
      });
    }

    if (servicio.familiar.usuario_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Solo el familiar que contrató el servicio puede valorarlo."
      });
    }

    if (servicio.estado !== "finalizado") {
      return res.status(400).json({
        success: false,
        message: "Solo se pueden valorar servicios que hayan sido marcados como finalizados."
      });
    }

    // 2. Verificar que no exista una valoración previa para este servicio
    const valoracionExistente = await Valoracion.findOne({ where: { servicio_id } });
    if (valoracionExistente) {
      return res.status(400).json({
        success: false,
        message: "Este servicio ya ha sido valorado previamente."
      });
    }

    // 3. Crear valoración
    const nuevaValoracion = await Valoracion.create({
      servicio_id,
      familiar_id: servicio.familiar_id,
      asistente_id: servicio.asistente_id,
      puntuacion: punt,
      comentario: comentario ? comentario.trim() : null
    });

    // 4. Recalcular promedio y total de valoraciones del asistente
    const todasLasValoraciones = await Valoracion.findAll({
      where: { asistente_id: servicio.asistente_id }
    });

    const total = todasLasValoraciones.length;
    const suma = todasLasValoraciones.reduce((acc, curr) => acc + curr.puntuacion, 0);
    const promedio = parseFloat((suma / total).toFixed(2));

    const asistente = await Asistente.findByPk(servicio.asistente_id);
    asistente.valoracion_promedio = promedio;
    asistente.total_valoraciones = total;
    await asistente.save();

    // 5. Notificar al asistente
    await Notificacion.create({
      usuario_id: servicio.asistente.usuario_id,
      tipo: "valoracion",
      titulo: "¡Has recibido una nueva valoración!",
      mensaje: `${req.user.nombre} te ha calificado con ${punt} estrellas: "${comentario || 'Sin comentario adicional'}".`,
      enlace: `/pages/asistente/dashboard.html`
    });

    return res.status(201).json({
      success: true,
      message: "Valoración registrada exitosamente. ¡Gracias por tus comentarios!",
      data: nuevaValoracion,
      asistenteRating: {
        promedio,
        total
      }
    });
  } catch (error) {
    console.error("Error al crear valoración:", error);
    return res.status(500).json({
      success: false,
      message: "Error al registrar la valoración.",
      error: error.message
    });
  }
};

// Listar valoraciones de un asistente
export const listarPorAsistente = async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const { count, rows: valoraciones } = await Valoracion.findAndCountAll({
      where: { asistente_id: id },
      include: [
        {
          model: Familiar,
          as: "familiar",
          include: [{ model: User, as: "usuario", attributes: ["id", "nombre", "apellido"] }]
        }
      ],
      order: [["createdAt", "DESC"]],
      limit: parseInt(limit, 10),
      offset
    });

    return res.json({
      success: true,
      total: count,
      page: parseInt(page, 10),
      totalPages: Math.ceil(count / parseInt(limit, 10)),
      data: valoraciones
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener las valoraciones del asistente.",
      error: error.message
    });
  }
};

export default {
  crearValoracion,
  listarPorAsistente
};
