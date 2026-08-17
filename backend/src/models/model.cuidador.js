import { db } from "../config/database.js";

export const getAllCuidadores = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM cuidadores", (err, result) => {
      if (err) reject(err);
      resolve(result);
    });
  });
};

export const createCuidador = (nombre, telefono, direccion, experiencia) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO cuidadores (nombre, telefono, direccion, experiencia) VALUES (?, ?, ?, ?)",
      [nombre, telefono, direccion, experiencia],
      (err, result) => {
        if (err) reject(err);
        resolve(result);
      }
    );
  });
};

export const deleteCuidador = (id) => {
  return new Promise((resolve, reject) => {
    db.query("DELETE FROM cuidadores WHERE id = ?", [id], (err, result) => {
      if (err) reject(err);
      resolve(result);
    });
  });
};
