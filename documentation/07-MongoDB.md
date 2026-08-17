# 07 — MongoDB y Persistencia NoSQL

## ¿Por qué MongoDB para los Mensajes de Chat?
A diferencia de las transacciones de facturación o los perfiles de usuario que requieren esquemas rígidos y relaciones estrictas, los **mensajes de chat** poseen características particulares:
1. **Alto Volumen de Escritura y Lectura**: Millones de mensajes y consultas paginadas por conversación.
2. **Estructura Flexible**: Un mensaje puede contener únicamente texto, o un objeto multimedia anidado (URL, tipo MIME, tamaño), o coordenadas geográficas con dirección.
3. **Escalabilidad Horizontal**: Los documentos NoSQL se indexan eficientemente por `conversationId` y `createdAt`.

## Esquema Mongoose (`Mensaje.model.js`)
```javascript
{
  conversationId: String,   // ID de la conversación asociada
  senderId: Number,         // ID del usuario emisor (relacionado con MySQL)
  receiverId: Number,       // ID del usuario receptor
  type: "TEXT" | "IMAGE" | "AUDIO" | "LOCATION",
  content: String,
  file: {
    url: String,
    name: String,
    mimeType: String,
    size: Number
  },
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  read: Boolean,
  deleted: Boolean,         // Eliminación lógica
  deletedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Modo Híbrido y Fallback Transparente
El sistema detecta automáticamente si el daemon de MongoDB está conectado. Si está offline en el entorno del estudiante, el controlador `chat.controller.js` utiliza la tabla relacional `MensajeSQL` como persistencia de respaldo sin interrumpir el funcionamiento de la aplicación ni de los WebSockets.
