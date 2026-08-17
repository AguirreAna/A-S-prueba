// Middleware para rutas no encontradas (404)
export const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
  });
};

// Middleware global de manejo de errores
export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error no controlado:", err);

  // Errores de validación de Sequelize
  if (err.name === "SequelizeValidationError" || err.name === "SequelizeUniqueConstraintError") {
    const mensajes = err.errors.map(e => e.message);
    return res.status(400).json({
      success: false,
      message: mensajes.join(". "),
      errors: mensajes
    });
  }

  // Errores de Multer
  if (err.name === "MulterError") {
    return res.status(400).json({
      success: false,
      message: `Error al subir archivo: ${err.message}`
    });
  }

  // Errores con código de estado HTTP personalizado
  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || "Ha ocurrido un error interno en el servidor";

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" ? { stack: err.stack } : {})
  });
};

export default {
  notFoundHandler,
  errorHandler
};
