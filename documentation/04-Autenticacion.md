# 04 — Autenticación y JWT

## ¿Cómo funciona el flujo de Autenticación?

```mermaid
sequenceDiagram
    autonumber
    actor Usuario as Usuario (Navegador)
    participant Front as Frontend (login.html)
    participant API as Express API (/api/auth/login)
    participant DB as MySQL (Sequelize)
    participant JWT as jsonwebtoken

    Usuario->>Front: Ingresa email y contraseña
    Front->>API: POST /api/auth/login {email, password}
    API->>DB: User.findOne({ where: { email } })
    DB-->>API: Retorna registro de usuario + password_hash
    API->>API: bcrypt.compare(password, password_hash)
    alt Contraseña Incorrecta
        API-->>Front: 401 Unauthorized { success: false, message: "Contraseña incorrecta" }
        Front-->>Usuario: Muestra mensaje de error en pantalla
    else Contraseña Válida
        API->>JWT: jwt.sign({ id, email, rol }, JWT_SECRET, { expiresIn: '24h' })
        JWT-->>API: token generado
        API-->>Front: 200 OK { success: true, token, user, redirectUrl }
        Front->>Front: localStorage.setItem("token", token)
        Front->>Front: localStorage.setItem("usuario", JSON.stringify(user))
        Front-->>Usuario: Redirecciona según el rol (/asistente o /familiar)
    end
```

## Middleware `verificarToken`
Ubicado en `backend/src/middlewares/auth.middleware.js`:
- Extrae la cabecera `Authorization: Bearer <token>`.
- Valida la firma del token con `JWT_SECRET`.
- Verifica que el usuario continúe existiendo y activo en la base de datos.
- Inyecta `req.user` para su uso en los controladores posteriores.
