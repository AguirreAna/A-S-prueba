import bcrypt from "bcrypt";
import { db } from "./src/config/database.js";

const crearUsuario = async () => {
  const password = await bcrypt.hash("123456", 10);

  db.query(
    "INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)",
    ["Alejandra", "ale@gmail.com", password],
    (err) => {
      if (err) throw err;
      console.log("Usuario creado correctamente");
      process.exit();
    }
  );
};

crearUsuario();
