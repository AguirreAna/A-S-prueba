import { Op } from "sequelize";
import {
  User,
  Asistente,
  Especializacion,
  Disponibilidad,
  Valoracion,
  Familiar,
  AsistenteEspecializacion
} from "../models/index.js";

// Listar asistentes con filtros avanzados
export const listarAsistentes = async (req, res) => {
  try {
    const { busqueda, especializacion, disponible, minRating, page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const whereAsistente = {};
    const whereUser = { activo: true };

    if (disponible !== undefined) {
      whereAsistente.disponible = disponible === "true" || disponible === "1";
    }

    if (minRating) {
      whereAsistente.valoracion_promedio = {
        [Op.gte]: parseFloat(minRating)
      };
    }

    if (busqueda) {
      whereUser[Op.or] = [
        { nombre: { [Op.like]: `%${busqueda}%` } },
        { apellido: { [Op.like]: `%${busqueda}%` } },
        { email: { [Op.like]: `%${busqueda}%` } }
      ];
    }

    const includeOptions = [
      {
        model: User,
        as: "usuario",
        attributes: ["id", "nombre", "apellido", "email"],
        where: whereUser
      },
      {
        model: Especializacion,
        as: "especializaciones",
        through: { attributes: [] },
        ...(especializacion ? { where: { id: parseInt(especializacion, 10) } } : {})
      },
      {
        model: Disponibilidad,
        as: "disponibilidades",
        where: { activo: true },
        required: false
      }
    ];

    const { count, rows: asistentes } = await Asistente.findAndCountAll({
      where: whereAsistente,
      include: includeOptions,
      distinct: true,
      order: [["valoracion_promedio", "DESC"], ["createdAt", "DESC"]],
      limit: parseInt(limit, 10),
      offset
    });

    return res.json({
      success: true,
      total: count,
      page: parseInt(page, 10),
      totalPages: Math.ceil(count / parseInt(limit, 10)),
      data: asistentes
    });
  } catch (error) {
    console.error("Error al listar asistentes:", error);
    return res.status(500).json({
      success: false,
      message: "Error al listar asistentes sanitarios.",
      error: error.message
    });
  }
};

// Listar asistentes disponibles en tiempo real
export const obtenerDisponibles = async (req, res) => {
  try {
    const ahora = new Date();
    const diaActual = ahora.getDay(); // 0 = Domingo, 1 = Lunes, etc.
    const horaActual = `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;

    const asistentes = await Asistente.findAll({
      where: { disponible: true },
      include: [
        {
          model: User,
          as: "usuario",
          attributes: ["id", "nombre", "apellido", "email"],
          where: { activo: true }
        },
        {
          model: Especializacion,
          as: "especializaciones",
          through: { attributes: [] }
        },
        {
          model: Disponibilidad,
          as: "disponibilidades",
          where: {
            activo: true,
            dia_semana: diaActual,
            hora_inicio: { [Op.lte]: horaActual },
            hora_fin: { [Op.gte]: horaActual }
          },
          required: false
        }
      ],
      order: [["valoracion_promedio", "DESC"]]
    });

    return res.json({
      success: true,
      diaActual,
      horaActual,
      total: asistentes.length,
      data: asistentes
    });
  } catch (error) {
    console.error("Error al obtener disponibles:", error);
    return res.status(500).json({
      success: false,
      message: "Error al obtener asistentes disponibles.",
      error: error.message
    });
  }
};

// Obtener perfil público / detallado de un asistente por ID
export const obtenerAsistentePorId = async (req, res) => {
  try {
    const { id } = req.params;

    const asistente = await Asistente.findByPk(id, {
      include: [
        {
          model: User,
          as: "usuario",
          attributes: ["id", "nombre", "apellido", "email"]
        },
        {
          model: Especializacion,
          as: "especializaciones",
          through: { attributes: [] }
        },
        {
          model: Disponibilidad,
          as: "disponibilidades",
          where: { activo: true },
          required: false
        },
        {
          model: Valoracion,
          as: "valoraciones",
          include: [
            {
              model: Familiar,
              as: "familiar",
              include: [{ model: User, as: "usuario", attributes: ["nombre", "apellido"] }]
            }
          ],
          limit: 10,
          order: [["createdAt", "DESC"]]
        }
      ]
    });

    if (!asistente) {
      return res.status(404).json({
        success: false,
        message: "Asistente sanitario no encontrado."
      });
    }

    return res.json({
      success: true,
      data: asistente
    });
  } catch (error) {
    console.error("Error al obtener asistente:", error);
    return res.status(500).json({
      success: false,
      message: "Error al obtener información del asistente.",
      error: error.message
    });
  }
};

// Obtener mi perfil privado de asistente (requiere autenticación rol 'asistente')
export const obtenerMiPerfil = async (req, res) => {
  try {
    const asistente = await Asistente.findOne({
      where: { usuario_id: req.user.id },
      include: [
        {
          model: User,
          as: "usuario",
          attributes: ["id", "nombre", "apellido", "email", "rol"]
        },
        {
          model: Especializacion,
          as: "especializaciones",
          through: { attributes: [] }
        },
        {
          model: Disponibilidad,
          as: "disponibilidades"
        }
      ]
    });

    if (!asistente) {
      return res.status(404).json({
        success: false,
        message: "Perfil de asistente no encontrado."
      });
    }

    return res.json({
      success: true,
      data: asistente
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener perfil.",
      error: error.message
    });
  }
};

// Actualizar perfil profesional del asistente
export const actualizarPerfil = async (req, res) => {
  try {
    const asistente = await Asistente.findOne({
      where: { usuario_id: req.user.id }
    });

    if (!asistente) {
      return res.status(404).json({
        success: false,
        message: "Perfil de asistente no encontrado."
      });
    }

    const {
      nombre,
      apellido,
      telefono,
      descripcion,
      biografia,
      experiencia,
      anios_experiencia,
      servicios_ofrecidos,
      tarifa_hora,
      disponible,
      especializaciones
    } = req.body;

    // Actualizar datos del usuario si vienen en el body
    if (nombre || apellido) {
      const user = await User.findByPk(req.user.id);
      if (nombre) user.nombre = nombre.trim();
      if (apellido) user.apellido = apellido.trim();
      await user.save();
    }

    // Actualizar campos del asistente
    if (telefono !== undefined) asistente.telefono = telefono;
    if (descripcion !== undefined) asistente.descripcion = descripcion;
    if (biografia !== undefined) asistente.biografia = biografia;
    if (experiencia !== undefined) asistente.experiencia = experiencia;
    if (anios_experiencia !== undefined) asistente.anios_experiencia = parseInt(anios_experiencia, 10) || 0;
    if (servicios_ofrecidos !== undefined) asistente.servicios_ofrecidos = servicios_ofrecidos;
    if (tarifa_hora !== undefined) asistente.tarifa_hora = parseFloat(tarifa_hora) || 0.00;
    if (disponible !== undefined) asistente.disponible = disponible === true || disponible === "true" || disponible === "1";

    // Si se subió foto o CV a través de Multer
    if (req.files) {
      if (req.files.foto && req.files.foto[0]) {
        asistente.foto = `/uploads/photos/${req.files.foto[0].filename}`;
      }
      if (req.files.cv && req.files.cv[0]) {
        asistente.cv = `/uploads/cvs/${req.files.cv[0].filename}`;
      }
    } else if (req.file) {
      if (req.file.fieldname === "foto") {
        asistente.foto = `/uploads/photos/${req.file.filename}`;
      } else if (req.file.fieldname === "cv") {
        asistente.cv = `/uploads/cvs/${req.file.filename}`;
      }
    }

    await asistente.save();

    // Actualizar especializaciones si se envían
    if (especializaciones) {
      let ids = [];
      if (Array.isArray(especializaciones)) {
        ids = especializaciones.map(id => parseInt(id, 10));
      } else if (typeof especializaciones === "string") {
        ids = especializaciones.split(",").map(id => parseInt(id.trim(), 10)).filter(Boolean);
      }
      await AsistenteEspecializacion.destroy({ where: { asistente_id: asistente.id } });
      for (const espId of ids) {
        await AsistenteEspecializacion.create({
          asistente_id: asistente.id,
          especializacion_id: espId
        });
      }
    }

    // Retornar perfil actualizado
    const perfilActualizado = await Asistente.findByPk(asistente.id, {
      include: [
        { model: User, as: "usuario", attributes: ["id", "nombre", "apellido", "email", "rol"] },
        { model: Especializacion, as: "especializaciones", through: { attributes: [] } },
        { model: Disponibilidad, as: "disponibilidades" }
      ]
    });

    return res.json({
      success: true,
      message: "Perfil profesional actualizado correctamente.",
      data: perfilActualizado
    });
  } catch (error) {
    console.error("Error al actualizar perfil:", error);
    return res.status(500).json({
      success: false,
      message: "Error al actualizar perfil del asistente.",
      error: error.message
    });
  }
};

// Obtener disponibilidad horaria del asistente
export const obtenerDisponibilidad = async (req, res) => {
  try {
    const asistenteId = req.params.id || req.user?.asistenteId;
    if (!asistenteId) {
      return res.status(400).json({ success: false, message: "ID de asistente requerido." });
    }

    const disponibilidades = await Disponibilidad.findAll({
      where: { asistente_id: asistenteId },
      order: [["dia_semana", "ASC"], ["hora_inicio", "ASC"]]
    });

    return res.json({
      success: true,
      data: disponibilidades
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al obtener disponibilidad.",
      error: error.message
    });
  }
};

// Actualizar horarios de disponibilidad del asistente
export const actualizarDisponibilidad = async (req, res) => {
  try {
    const asistente = await Asistente.findOne({ where: { usuario_id: req.user.id } });
    if (!asistente) {
      return res.status(404).json({ success: false, message: "Perfil de asistente no encontrado." });
    }

    const { horarios, disponible } = req.body;

    if (disponible !== undefined) {
      asistente.disponible = disponible === true || disponible === "true" || disponible === "1";
      await asistente.save();
    }

    if (Array.isArray(horarios)) {
      // Reemplazar horarios existentes
      await Disponibilidad.destroy({ where: { asistente_id: asistente.id } });
      for (const h of horarios) {
        if (h.dia_semana !== undefined && h.hora_inicio && h.hora_fin) {
          await Disponibilidad.create({
            asistente_id: asistente.id,
            dia_semana: parseInt(h.dia_semana, 10),
            hora_inicio: h.hora_inicio,
            hora_fin: h.hora_fin,
            activo: h.activo !== undefined ? (h.activo === true || h.activo === "true" || h.activo === 1) : true
          });
        }
      }
    }

    const listaActualizada = await Disponibilidad.findAll({
      where: { asistente_id: asistente.id },
      order: [["dia_semana", "ASC"], ["hora_inicio", "ASC"]]
    });

    return res.json({
      success: true,
      message: "Disponibilidad y horarios actualizados exitosamente.",
      disponible: asistente.disponible,
      data: listaActualizada
    });
  } catch (error) {
    console.error("Error al actualizar disponibilidad:", error);
    return res.status(500).json({
      success: false,
      message: "Error al actualizar disponibilidad.",
      error: error.message
    });
  }
};

// Toggle rápido de disponibilidad (disponible / no disponible)
export const toggleDisponibilidad = async (req, res) => {
  try {
    const asistente = await Asistente.findOne({ where: { usuario_id: req.user.id } });
    if (!asistente) {
      return res.status(404).json({ success: false, message: "Perfil de asistente no encontrado." });
    }

    asistente.disponible = !asistente.disponible;
    await asistente.save();

    return res.json({
      success: true,
      message: `Disponibilidad cambiada a: ${asistente.disponible ? "Disponible" : "No disponible"}`,
      disponible: asistente.disponible
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al cambiar disponibilidad.",
      error: error.message
    });
  }
};

export default {
  listarAsistentes,
  obtenerDisponibles,
  obtenerAsistentePorId,
  obtenerMiPerfil,
  actualizarPerfil,
  obtenerDisponibilidad,
  actualizarDisponibilidad,
  toggleDisponibilidad
};
