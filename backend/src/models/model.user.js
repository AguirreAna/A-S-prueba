import { db } from "../config/database.js";

export const findUserByEmail = (email) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT * FROM usuarios WHERE email = ?", [email], (err, result) => {
      if (err) reject(err);
      resolve(result[0]);
    });
  });
};

export const createUser = (nombre, email, password) => {
  return new Promise((resolve, reject) => {
    db.query(
      "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)",
      [nombre, email, password],
      (err, result) => {
        if (err) reject(err);
        resolve(result);
      }
    );
  });
};
