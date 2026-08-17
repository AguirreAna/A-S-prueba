import { getAllCuidadores, createCuidador, deleteCuidador } from "../models/model.cuidador.js";

export const listarCuidadores = async (req, res) => {
  const cuidadores = await getAllCuidadores();
  res.json(cuidadores);
};

export const agregarCuidador = async (req, res) => {
  const { nombre, telefono, direccion, experiencia } = req.body;

  await createCuidador(nombre, telefono, direccion, experiencia);

  res.json({ msg: "Cuidador agregado correctamente" });
};

export const eliminarCuidador = async (req, res) => {
  const { id } = req.params;

  await deleteCuidador(id);

  res.json({ msg: "Cuidador eliminado" });
};
