import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { findUserByEmail, createUser } from "../models/model.user.js";

export const register = async (req, res) => {
  const { nombre, email, password } = req.body;

  const userExists = await findUserByEmail(email);
  if (userExists) return res.status(400).json({ msg: "El email ya está registrado" });

  const hashed = await bcrypt.hash(password, 10);

  await createUser(nombre, email, hashed);

  res.json({ msg: "Usuario registrado correctamente" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await findUserByEmail(email);
  if (!user) return res.status(404).json({ msg: "Usuario no encontrado" });

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) return res.status(401).json({ msg: "Contraseña incorrecta" });

  const token = jwt.sign(
    { id: user.id, email: user.email },
    "SECRET_KEY",
    { expiresIn: "1h" }
  );

  res.json({ msg: "Login exitoso", token });
};
