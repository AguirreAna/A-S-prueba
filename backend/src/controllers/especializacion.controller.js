import { Especializacion } from "../models/index.js";

// Listar todas las especializaciones sanitarias disponibles
export const listarEspecializaciones = async (req, res) => {
  try {
    const especializaciones = await Especializacion.findAll({
      order: [["nombre", "ASC"]]
    });

    return res.json({
      success: true,
      total: especializaciones.length,
      data: especializaciones
    });
  } catch (error) {
    console.error("Error al listar especializaciones:", error);
    return res.status(500).json({
      success: false,
      message: "Error al obtener especializaciones.",
      error: error.message
    });
  }
};

// Crear nueva especialización (Admin o inicialización)
export const crearEspecializacion = async (req, res) => {
  try {
    const { nombre, descripcion, icono } = req.body;

    if (!nombre) {
      return res.status(400).json({
        success: false,
        message: "El nombre de la especialización es obligatorio."
      });
    }

    const [esp, created] = await Especializacion.findOrCreate({
      where: { nombre: nombre.trim() },
      defaults: {
        descripcion: descripcion || "Atención sanitaria especializada.",
        icono: icono || "bi-heart-pulse"
      }
    });

    return res.status(created ? 201 : 200).json({
      success: true,
      message: created ? "Especialización creada con éxito." : "La especialización ya existía.",
      data: esp
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error al crear especialización.",
      error: error.message
    });
  }
};

export default {
  listarEspecializaciones,
  crearEspecializacion
};
