# 15 — Seguridad y Buenas Prácticas

## Medidas de Seguridad Implementadas
1. **Hasheo de Contraseñas con `bcrypt`**: Contraseñas cifradas con salt de 10 rondas; nunca se almacenan en texto plano.
2. **Tokens JWT Firmados**: Con expiración configurable (`JWT_EXPIRES_IN=24h`) y clave secreta en `.env`.
3. **Autorización RBAC**: Verificación de roles tanto en rutas de backend como en el frontend.
4. **Sanitización de Datos y Consultas Parametrizadas**: Sequelize utiliza consultas preparadas, previniendo inyecciones SQL.
5. **Protección de Archivos (Multer)**: Validación estricta de tipos MIME permitidos y límite de tamaño a 15MB.
6. **Protección de Datos Sensibles**: Exclusión automática de contraseñas y hashes en respuestas JSON mediante atributos Sequelize `attributes: { exclude: ['password'] }`.
7. **Gestión de Secretos**: `.env` excluido del control de versiones en `.gitignore`.
