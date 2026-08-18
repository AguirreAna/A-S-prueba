# 18 — Guía de Instalación y Ejecución Local

Sigue estos pasos para poner en marcha el proyecto en tu máquina local:

## 1. Requisitos Previos
- **Node.js**: v18 o superior.
- **MySQL**: (vía XAMPP, WAMP o servicio independiente).
- **MongoDB**: (opcional para persistencia NoSQL de chat, el sistema incluye fallback relacional).

## 2. Instalación de Dependencias
```bash
npm install
```

## 3. Configuración de Variables de Entorno
Copia el archivo `.env.example` a `.env`:
```bash
cp .env.example .env
```
Edita `.env` con tus credenciales de MySQL:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=cuidadores_app
DB_DIALECT=mysql
JWT_SECRET=tu_clave_secreta_jwt_aqui
MONGO_URI=mongodb://localhost:27017/cuidadores_chat
```

## 4. Crear Base de Datos y Cargar Datos de Prueba (Seed)
Asegúrate de que MySQL esté iniciado (ej. en XAMPP/WAMP) y crea la base de datos `cuidadores_app`.
Luego ejecuta el seeder:
```bash
npm run seed
```

## 5. Iniciar el Servidor
```bash
npm start
# o en modo desarrollo con reinicio automático:
npm run dev
```

## 6. Acceder a la Plataforma
Abre tu navegador en:
👉 `http://localhost:3000` o `http://localhost:3000/pages/index.html`

### Credenciales de Prueba Incluidas en el Seed:
- **Asistente Sanitario**: `ale@gmail.com` / `123456`
- **Asistente Kinesiólogo**: `carlos.asistente@gmail.com` / `123456`
- **Familiar / Tutor**: `lucas.familiar@gmail.com` / `123456`
- **Administrador**: `admin@asistenciasanitaria.com` / `Admin123!`
