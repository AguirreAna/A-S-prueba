import {
  Servicio,
  Asistente,
  Familiar,
  User,
  Valoracion,
  Notificacion
} from "../models/index.js";

// Crear solicitud de servicio (Familiar -> Asistente)
export const crearSolicitud = async (req, res) => {
  try {
    const { asistente_id, fecha, hora, duracion_horas, descripcion, direccion } = req.body;

    if (!asistente_id || !fecha || !hora || !descripcion) {
      return res.status(400).json({
        success: false,
        message: "Asistente, fecha, hora y descripción son campos obligatorios."
      });
    }

    // Obtener perfil de familiar del usuario actual
    const familiar = await Familiar.findOne({ where: { usuario_id: req.user.id } });
    if (!familiar) {
      return res.status(403).json({
        success: false,
        message: "Debe contar con un perfil de familiar para solicitar servicios."
      });
    }

    // Verificar que el asistente exista
    const asistente = await Asistente.findByPk(asistente_id, {
      include: [{ model: User, as: "usuario" }]
    });
    if (!asistente) {
      return res.status(404).json({
        success: false,
        message: "El asistente sanitario seleccionado no existe."
      });
    }

    const duracion = parseInt(duracion_horas, 10) || 2;
    const precioTotal = (parseFloat(asistente.tarifa_hora) || 0) * duracion;

    // Crear el servicio en estado pendiente
    const servicio = await Servicio.create({
      familiar_id: familiar.id,
      asistente_id: asistente.id,
      fecha,
      hora,
      duracion_horas: duracion,
      descripcion,
      direccion: direccion || familiar.direccion || "A coordinar",
      precio_total: precioTotal,
      estado: "pendiente"
    });

    // Notificar al asistente
    await Notificacion.create({
      usuario_id: asistente.usuario_id,
      tipo: "solicitud",
      titulo: "Nueva solicitud de asistencia",
      mensaje: `${req.user.nombre} ${req.user.apellido} te ha enviado una solicitud de servicio para el ${fecha} a las ${hora}.`,
      enlace: `/pages/asistente/servicios.html`
    });

    const servicioCompleto = await Servicio.findByPk(servicio.id, {
      include: [
        {
          model: Asistente,
          as: "asistente",
          include: [{ model: User, as: "usuario", attributes: ["nombre", "apellido", "email"] }]
        },
        {
          model: Familiar,
          as: "familiar",
          include: [{ model: User, as: "usuario", attributes: ["nombre", "apellido", "email"] }]
        }
      ]
    });

    return res.status(201).json({
      success: true,
      message: "Solicitud de asistencia enviada correctamente.",
      data: servicioCompleto
    });
  } catch (error) {
    console.error("Error al crear servicio:", error);
    return res.status(500).json({
      success: false,
      message: "Error al crear la solicitud de servicio.",
      error: error.message
    });
  }
};

// Listar servicios según el rol del usuario autenticado
export const listarServicios = async (req, res) => {
  try {
    const { estado } = req.query;
    const whereServicio = {};

    if (estado) {
      whereServicio.estado = estado;
    }

    if (req.user.rol === "asistente") {
      const asistente = await Asistente.findOne({ where: { usuario_id: req.user.id } });
      if (!asistente) return res.json({ success: true, data: [] });
      whereServicio.asistente_id = asistente.id;
    } else if (req.user.rol === "familiar") {
      const familiar = await Familiar.findOne({ where: { usuario_id: req.user.id } });
      if (!familiar) return res.json({ success: true, data: [] });
      whereServicio.familiar_id = familiar.id;
    }

    const servicios = await Servicio.findAll({
      where: whereServicio,
      include: [
        {
          model: Asistente,
          as: "asistente",
          include: [{ model: User, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] }]
        },
        {
          model: Familiar,
          as: "familiar",
          include: [{ model: User, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] }]
        },
        {
          model: Valoracion,
          as: "valoracion",
          required: false
        }
      ],
      order: [["fecha", "DESC"], ["hora", "DESC"]]
    });

    return res.json({
      success: true,
      data: servicios
    });
  } catch (error) {
    console.error("Error al listar servicios:", error);
    return res.status(500).json({
      success: false,
      message: "Error al obtener la lista de servicios.",
      error: error.message
    });
  }
};

// Obtener detalle de un servicio por ID
export const obtenerServicioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const servicio = await Servicio.findByPk(id, {
      include: [
        {
          model: Asistente,
          as: "asistente",
          include: [{ model: User, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] }]
        },
        {
          model: Familiar,
          as: "familiar",
          include: [{ model: User, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] }]
        },
        {
          model: Valoracion,
          as: "valoracion",
          required: false
        }
      ]
    });

    if (!servicio) {
      return res.status(404).json({
        success: false,
        message: "Servicio no encontrado."
      });
    }

    return res.json({
      success: true,
      data: servicio
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener el servicio.",
      error: error.message
    });
  }
};

// Cambiar estado de un servicio (aceptar, rechazar, finalizar, cancelar)
export const cambiarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado, notas_asistente } = req.body;

    const estadosValidos = ["pendiente", "aceptado", "rechazado", "en_curso", "finalizado", "cancelado"];
    if (!estadosValidos.includes(estado)) {
      return res.status(400).json({
        success: false,
        message: `Estado inválido. Los estados permitidos son: ${estadosValidos.join(", ")}`
      });
    }

    const servicio = await Servicio.findByPk(id, {
      include: [
        { model: Asistente, as: "asistente", include: [{ model: User, as: "usuario" }] },
        { model: Familiar, as: "familiar", include: [{ model: User, as: "usuario" }] }
      ]
    });

    if (!servicio) {
      return res.status(404).json({
        success: false,
        message: "Servicio no encontrado."
      });
    }

    // Validar permisos
    const esAsistenteDelServicio = servicio.asistente.usuario_id === req.user.id;
    const esFamiliarDelServicio = servicio.familiar.usuario_id === req.user.id;

    if (!esAsistenteDelServicio && !esFamiliarDelServicio && req.user.rol !== "admin") {
      return res.status(403).json({
        success: false,
        message: "No tienes permisos para modificar este servicio."
      });
    }

    // El familiar solo puede cancelar si está pendiente o aceptado
    if (esFamiliarDelServicio && !esAsistenteDelServicio) {
      if (estado !== "cancelado") {
        return res.status(403).json({
          success: false,
          message: "Como familiar solo puedes cancelar una solicitud."
        });
      }
    }

    servicio.estado = estado;
    if (notas_asistente !== undefined) {
      servicio.notas_asistente = notas_asistente;
    }
    await servicio.save();

    // Notificar a la otra parte
    let destinatarioId = null;
    let tituloNotif = "";
    let mensajeNotif = "";

    if (esAsistenteDelServicio) {
      destinatarioId = servicio.familiar.usuario_id;
      if (estado === "aceptado") {
        tituloNotif = "¡Solicitud Aceptada!";
        mensajeNotif = `${servicio.asistente.usuario.nombre} ha aceptado tu solicitud de asistencia para el ${servicio.fecha}.`;
      } else if (estado === "rechazado") {
        tituloNotif = "Solicitud Rechazada";
        mensajeNotif = `${servicio.asistente.usuario.nombre} no puede atender tu solicitud en esta ocasión.`;
      } else if (estado === "finalizado") {
        tituloNotif = "Servicio Finalizado";
        mensajeNotif = `Tu servicio con ${servicio.asistente.usuario.nombre} ha sido marcado como finalizado. ¡Ya puedes dejar tu valoración!`;
      }
    } else if (esFamiliarDelServicio) {
      destinatarioId = servicio.asistente.usuario_id;
      if (estado === "cancelado") {
        tituloNotif = "Solicitud Cancelada";
        mensajeNotif = `${servicio.familiar.usuario.nombre} ha cancelado la solicitud del ${servicio.fecha}.`;
      }
    }

    if (destinatarioId && tituloNotif) {
      await Notificacion.create({
        usuario_id: destinatarioId,
        tipo: estado,
        titulo: tituloNotif,
        mensaje: mensajeNotif,
        enlace: req.user.rol === "asistente" ? "/pages/familiar/servicios.html" : "/pages/asistente/servicios.html"
      });
    }

    return res.json({
      success: true,
      message: `El estado del servicio ha cambiado a '${estado}'.`,
      data: servicio
    });
  } catch (error) {
    console.error("Error al cambiar estado de servicio:", error);
    return res.status(500).json({
      success: false,
      message: "Error al actualizar estado del servicio.",
      error: error.message
    });
  }
};

export default {
  crearSolicitud,
  listarServicios,
  obtenerServicioPorId,
  cambiarEstado
};
