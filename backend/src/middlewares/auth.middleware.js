import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const token = req.headers["authorization"];

  if (!token) {
    return res.status(403).json({ msg: "Acceso denegado. Falta token." });
  }

  try {
    const tokenSinBearer = token.replace("Bearer ", "");
    const decoded = jwt.verify(tokenSinBearer, "SECRET_KEY");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token inválido o expirado" });
  }
};
