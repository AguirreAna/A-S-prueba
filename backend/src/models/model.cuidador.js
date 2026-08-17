import { Asistente } from "./model.asistente.js";
import { User } from "./model.user.js";

// Funciones de compatibilidad con código legacy
export const getAllCuidadores = async () => {
  const list = await Asistente.findAll({
    include: [{ model: User, as: "usuario", attributes: ["id", "nombre", "apellido", "email"] }]
  });
  return list.map(a => ({
    id: a.id,
    nombre: a.usuario ? `${a.usuario.nombre} ${a.usuario.apellido}` : "Sin nombre",
    telefono: a.telefono,
    direccion: a.descripcion,
    experiencia: a.experiencia
  }));
};

export const createCuidador = async (nombre, telefono, direccion, experiencia) => {
  // Crear usuario genérico y asistente vinculado
  const user = await User.create({
    nombre,
    apellido: "Asistente",
    email: `cuidador_${Date.now()}@asistencia.com`,
    password: "Password123!",
    rol: "asistente"
  });
  return await Asistente.create({
    usuario_id: user.id,
    telefono,
    descripcion: direccion,
    experiencia
  });
};

export const deleteCuidador = async (id) => {
  return await Asistente.destroy({ where: { id } });
};

export default {
  getAllCuidadores,
  createCuidador,
  deleteCuidador
};
