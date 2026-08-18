# 02 — Arquitectura del Sistema

La plataforma sigue una arquitectura en capas desacopladas, modular y orientada a servicios RESTful con comunicación bidireccional en tiempo real.

## Diagrama de Flujo y Componentes

```mermaid
flowchart TD
    subgraph Frontend [Cliente Frontend]
      UI_Fam[Vistas Familiar / Tutor]
      UI_Ast[Vistas Asistente Sanitario]
      UI_Pub[Vistas Públicas / Landing]
      JS_API[Cliente HTTP api.js]
      JS_Auth[Módulo de Sesión auth.js]
      WS_Client[Socket.IO Client]
    end

    subgraph Backend [Servidor Express / Node.js]
      Server[server.js / app.js]
      Middlewares[Auth / Rol / Multer / Error Handlers]
      Controllers[Controladores REST]
      SocketServer[Servidor Socket.IO chat.socket.js]
    end

    subgraph DataLayer [Capa de Persistencia Híbrida]
      Sequelize[ORM Sequelize]
      MySQL[(MySQL Relacional)]
      Mongoose[ODM Mongoose]
      MongoDB[(MongoDB NoSQL)]
      Uploads[(Directorio /uploads)]
    end

    UI_Pub --> JS_API
    UI_Fam --> JS_API
    UI_Ast --> JS_API
    UI_Fam --> WS_Client
    UI_Ast --> WS_Client

    JS_API --> Server
    WS_Client <--> SocketServer

    Server --> Middlewares
    Middlewares --> Controllers
    Controllers --> Sequelize
    Controllers --> Mongoose
    Controllers --> Uploads

    Sequelize --> MySQL
    Mongoose --> MongoDB
```

## Separación de Responsabilidades
1. **Frontend**: HTML5 semántico, CSS3 con tokens HSL/RGB, Bootstrap 5 y JavaScript ES6 modular (`api.js`, `auth.js`, `navbar.js`).
2. **Backend**: Node.js con Express 5.
3. **Capa Relacional (MySQL / Sequelize)**: Datos estructurados, integridad referencial, transacciones de servicios y valoraciones.
4. **Capa NoSQL (MongoDB / Mongoose)**: Mensajes de chat, metadatos flexibles multimedia y eventos.
5. **Capa en Tiempo Real (Socket.IO)**: Salas por conversación y por usuario para entrega instantánea de mensajes y notificaciones.
