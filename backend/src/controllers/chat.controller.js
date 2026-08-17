import { Op } from "sequelize";
import {
  Conversacion,
  MensajeSQL,
  User,
  Asistente,
  Familiar,
  Notificacion
} from "../models/index.js";
import { MensajeMongo } from "../models/mongo/Mensaje.model.js";
import { isMongoConnected } from "../config/mongo.js";
import { getSocketIO } from "../sockets/chat.socket.js";

// Obtener o crear conversación entre familiar y asistente
export const obtenerOCrearConversacion = async (req, res) => {
  try {
    const { otroUsuarioId, asistenteId } = req.body;
    let targetUserId = otroUsuarioId;

    // Si se pasa asistenteId en lugar de usuarioId, buscar el usuario_id del asistente
    if (!targetUserId && asistenteId) {
      const ast = await Asistente.findByPk(asistenteId);
      if (ast) targetUserId = ast.usuario_id;
    }

    if (!targetUserId) {
      return res.status(400).json({
        success: false,
        message: "Debe especificar el usuario o asistente con quien conversar."
      });
    }

    if (parseInt(targetUserId, 10) === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "No puedes iniciar una conversación contigo mismo."
      });
    }

    // Identificar roles en la conversación
    let familiarUserId = req.user.rol === "familiar" ? req.user.id : targetUserId;
    let asistenteUserId = req.user.rol === "asistente" ? req.user.id : targetUserId;

    // Buscar conversación existente
    let conversacion = await Conversacion.findOne({
      where: {
        familiar_usuario_id: familiarUserId,
        asistente_usuario_id: asistenteUserId
      },
      include: [
        { model: User, as: "familiarUsuario", attributes: ["id", "nombre", "apellido", "email"] },
        {
          model: User,
          as: "asistenteUsuario",
          attributes: ["id", "nombre", "apellido", "email"],
          include: [{ model: Asistente, as: "asistente", attributes: ["id", "foto", "descripcion"] }]
        }
      ]
    });

    if (!conversacion) {
      conversacion = await Conversacion.create({
        familiar_usuario_id: familiarUserId,
        asistente_usuario_id: asistenteUserId,
        ultimo_mensaje: "Conversación iniciada"
      });

      conversacion = await Conversacion.findByPk(conversacion.id, {
        include: [
          { model: User, as: "familiarUsuario", attributes: ["id", "nombre", "apellido", "email"] },
          {
            model: User,
            as: "asistenteUsuario",
            attributes: ["id", "nombre", "apellido", "email"],
            include: [{ model: Asistente, as: "asistente", attributes: ["id", "foto", "descripcion"] }]
          }
        ]
      });
    }

    return res.json({
      success: true,
      data: conversacion
    });
  } catch (error) {
    console.error("Error al obtener/crear conversación:", error);
    return res.status(500).json({
      success: false,
      message: "Error al gestionar la conversación.",
      error: error.message
    });
  }
};

// Listar conversaciones del usuario autenticado
export const listarConversaciones = async (req, res) => {
  try {
    const userId = req.user.id;

    const conversaciones = await Conversacion.findAll({
      where: {
        [Op.or]: [
          { familiar_usuario_id: userId },
          { asistente_usuario_id: userId }
        ]
      },
      include: [
        {
          model: User,
          as: "familiarUsuario",
          attributes: ["id", "nombre", "apellido", "email"],
          include: [{ model: Familiar, as: "familiar", attributes: ["id", "foto"] }]
        },
        {
          model: User,
          as: "asistenteUsuario",
          attributes: ["id", "nombre", "apellido", "email"],
          include: [{ model: Asistente, as: "asistente", attributes: ["id", "foto", "descripcion"] }]
        }
      ],
      order: [["updatedAt", "DESC"]]
    });

    return res.json({
      success: true,
      data: conversaciones
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al listar conversaciones.",
      error: error.message
    });
  }
};

// Listar mensajes de una conversación
export const listarMensajes = async (req, res) => {
  try {
    const { id } = req.params; // ID de conversación
    const { page = 1, limit = 50 } = req.query;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    // Validar pertenencia a la conversación
    const conversacion = await Conversacion.findByPk(id);
    if (!conversacion) {
      return res.status(404).json({ success: false, message: "Conversación no encontrada." });
    }

    const esParticipante =
      conversacion.familiar_usuario_id === req.user.id ||
      conversacion.asistente_usuario_id === req.user.id ||
      req.user.rol === "admin";

    if (!esParticipante) {
      return res.status(403).json({ success: false, message: "No tienes acceso a este chat." });
    }

    // 1. Si MongoDB está conectado, buscar en Mongo
    if (isMongoConnected) {
      try {
        const mensajesMongo = await MensajeMongo.find({ conversationId: String(id) })
          .sort({ createdAt: 1 })
          .skip(offset)
          .limit(parseInt(limit, 10));

        const formatted = mensajesMongo.map(m => ({
          id: m._id,
          conversacion_id: parseInt(m.conversationId, 10) || id,
          emisor_id: m.senderId,
          receptor_id: m.receiverId,
          tipo: m.type,
          contenido: m.deleted ? "Este mensaje fue eliminado" : m.content,
          archivo_url: m.deleted ? null : m.file?.url,
          archivo_nombre: m.deleted ? null : m.file?.name,
          archivo_tipo: m.deleted ? null : m.file?.mimeType,
          archivo_tamano: m.deleted ? null : m.file?.size,
          ubicacion_lat: m.deleted ? null : m.location?.latitude,
          ubicacion_lng: m.deleted ? null : m.location?.longitude,
          ubicacion_direccion: m.deleted ? null : m.location?.address,
          leido: m.read,
          eliminado: m.deleted,
          createdAt: m.createdAt
        }));

        return res.json({ success: true, fuente: "mongodb", data: formatted });
      } catch (err) {
        console.warn("Fallo lectura en Mongo, usando fallback MySQL:", err.message);
      }
    }

    // 2. Fallback o lectura en MySQL (MensajeSQL)
    const mensajesSQL = await MensajeSQL.findAll({
      where: { conversacion_id: id },
      include: [
        { model: User, as: "emisor", attributes: ["id", "nombre", "apellido"] }
      ],
      order: [["createdAt", "ASC"]],
      limit: parseInt(limit, 10),
      offset
    });

    const resultado = mensajesSQL.map(m => {
      const obj = m.toJSON();
      if (obj.eliminado) {
        obj.contenido = "Este mensaje fue eliminado";
        obj.archivo_url = null;
        obj.ubicacion_lat = null;
        obj.ubicacion_lng = null;
      }
      return obj;
    });

    return res.json({
      success: true,
      fuente: "mysql",
      data: resultado
    });
  } catch (error) {
    console.error("Error al listar mensajes:", error);
    return res.status(500).json({
      success: false,
      message: "Error al cargar mensajes.",
      error: error.message
    });
  }
};

// Enviar un mensaje (Texto, Imagen, Audio, Ubicación)
export const enviarMensaje = async (req, res) => {
  try {
    const { conversacion_id, tipo, contenido, archivo, ubicacion } = req.body;

    if (!conversacion_id) {
      return res.status(400).json({ success: false, message: "ID de conversación requerido." });
    }

    const conversacion = await Conversacion.findByPk(conversacion_id);
    if (!conversacion) {
      return res.status(404).json({ success: false, message: "Conversación no encontrada." });
    }

    // Determinar receptor
    const receptorId =
      conversacion.familiar_usuario_id === req.user.id
        ? conversacion.asistente_usuario_id
        : conversacion.familiar_usuario_id;

    const tipoMensaje = (tipo || "TEXT").toUpperCase();
    const textoContenido = contenido || "";

    // 1. Guardar en MySQL (MensajeSQL)
    const nuevoMensajeSQL = await MensajeSQL.create({
      conversacion_id,
      emisor_id: req.user.id,
      tipo: tipoMensaje,
      contenido: textoContenido,
      archivo_url: archivo?.url || null,
      archivo_nombre: archivo?.nombre || null,
      archivo_tipo: archivo?.tipo || null,
      archivo_tamano: archivo?.tamano || null,
      ubicacion_lat: ubicacion?.lat || null,
      ubicacion_lng: ubicacion?.lng || null,
      ubicacion_direccion: ubicacion?.direccion || null
    });

    // 2. Si MongoDB está conectado, guardar documento en Mongo
    if (isMongoConnected) {
      try {
        await MensajeMongo.create({
          conversationId: String(conversacion_id),
          senderId: req.user.id,
          receiverId,
          type: tipoMensaje,
          content: textoContenido,
          file: archivo ? {
            url: archivo.url,
            name: archivo.nombre,
            mimeType: archivo.tipo,
            size: archivo.tamano
          } : undefined,
          location: ubicacion ? {
            latitude: ubicacion.lat,
            longitude: ubicacion.lng,
            address: ubicacion.direccion
          } : undefined
        });
      } catch (err) {
        console.warn("No se pudo guardar en MongoDB:", err.message);
      }
    }

    // 3. Actualizar último mensaje en la conversación
    let previewTexto = textoContenido;
    if (tipoMensaje === "IMAGE") previewTexto = "📷 Fotografía";
    if (tipoMensaje === "AUDIO") previewTexto = "🎵 Mensaje de voz";
    if (tipoMensaje === "LOCATION") previewTexto = "📍 Ubicación compartida";

    conversacion.ultimo_mensaje = previewTexto;
    conversacion.fecha_ultimo_mensaje = new Date();
    await conversacion.save();

    // 4. Emitir evento por Socket.IO si el socket está activo
    const io = getSocketIO();
    const payloadSocket = {
      ...nuevoMensajeSQL.toJSON(),
      emisor: {
        id: req.user.id,
        nombre: req.user.nombre,
        apellido: req.user.apellido
      }
    };

    if (io) {
      io.to(`conv_${conversacion_id}`).emit("receive_message", payloadSocket);
      io.to(`user_${receptorId}`).emit("new_message_notification", {
        conversacion_id,
        emisorNombre: `${req.user.nombre} ${req.user.apellido}`,
        mensaje: previewTexto
      });
    }

    // 5. Crear notificación en base de datos para el receptor
    await Notificacion.create({
      usuario_id: receptorId,
      tipo: "mensaje",
      titulo: `Nuevo mensaje de ${req.user.nombre}`,
      mensaje: previewTexto,
      enlace: req.user.rol === "asistente" ? "/pages/familiar/mensajes.html" : "/pages/asistente/mensajes.html"
    });

    return res.status(201).json({
      success: true,
      message: "Mensaje enviado con éxito.",
      data: payloadSocket
    });
  } catch (error) {
    console.error("Error al enviar mensaje:", error);
    return res.status(500).json({
      success: false,
      message: "Error al enviar el mensaje.",
      error: error.message
    });
  }
};

// Eliminar mensaje propio (Eliminación lógica)
export const eliminarMensaje = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Buscar en MySQL
    const mensajeSQL = await MensajeSQL.findByPk(id);
    if (!mensajeSQL) {
      return res.status(404).json({ success: false, message: "Mensaje no encontrado." });
    }

    if (mensajeSQL.emisor_id !== req.user.id && req.user.rol !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Solo puedes eliminar tus propios mensajes."
      });
    }

    mensajeSQL.eliminado = true;
    mensajeSQL.deletedAt = new Date();
    await mensajeSQL.save();

    // 2. Si Mongo está activo, marcar eliminado
    if (isMongoConnected) {
      try {
        await MensajeMongo.updateOne(
          { conversationId: String(mensajeSQL.conversacion_id), senderId: req.user.id },
          { $set: { deleted: true, deletedAt: new Date() } }
        );
      } catch (err) {
        // Silencioso
      }
    }

    // 3. Emitir evento por Socket.IO
    const io = getSocketIO();
    if (io) {
      io.to(`conv_${mensajeSQL.conversacion_id}`).emit("message_deleted", {
        mensajeId: id,
        conversacionId: mensajeSQL.conversacion_id
      });
    }

    return res.json({
      success: true,
      message: "Mensaje eliminado correctamente."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al eliminar mensaje.",
      error: error.message
    });
  }
};

// Subir archivo para el chat (Foto, Audio, Documento)
export const subirArchivoChat = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No se ha seleccionado ningún archivo."
      });
    }

    const file = req.file;
    const subfolder = file.fieldname === "audio" ? "audio" : "chat";
    const fileUrl = `/uploads/${subfolder}/${file.filename}`;

    return res.json({
      success: true,
      message: "Archivo subido correctamente.",
      data: {
        url: fileUrl,
        nombre: file.originalname,
        tipo: file.mimetype,
        tamano: file.size
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al subir archivo.",
      error: error.message
    });
  }
};

export default {
  obtenerOCrearConversacion,
  listarConversaciones,
  listarMensajes,
  enviarMensaje,
  eliminarMensaje,
  subirArchivoChat
};
