# 14 — Frontend y Experiencia de Usuario (UX)

El frontend está construido sobre estándares web modernos sin dependencias de frameworks pesados, garantizando máxima velocidad de carga y simplicidad de mantenimiento.

## Componentes Compartidos
- **`frontend/css/main.css`**: Sistema de diseño con variables CSS, sombras, tipografía `Poppins`, tarjetas interactivas y estilos de chat.
- **`frontend/js/api.js`**: Cliente HTTP global que inyecta automáticamente el token JWT en las cabeceras `Authorization` y maneja errores con alertas toast.
- **`frontend/js/auth.js`**: Manejo de sesión, guardas de rol (`Auth.requireRole()`) y redirecciones.
- **`frontend/js/navbar.js`**: Barra de navegación unificada que detecta el rol logueado y muestra las opciones pertinentes (campana de notificaciones con contador, perfil, logout).

## Jerarquía de Páginas
- **Públicas**: `/` (Inicio), `/consulta` (Consulta pública), `/login`, `/registrar`, `/informacion`, `/contacto`.
- **Área del Asistente**: `/asistente/dashboard`, `/asistente/perfil`, `/asistente/disponibilidad`, `/asistente/servicios`, `/asistente/mensajes`, `/asistente/notificaciones`.
- **Área del Familiar**: `/familiar/dashboard`, `/familiar/asistentes`, `/familiar/asistente-detalle`, `/familiar/servicios`, `/familiar/mensajes`, `/familiar/notificaciones`, `/familiar/perfil`.
