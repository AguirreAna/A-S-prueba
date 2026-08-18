import bcrypt from "bcrypt";
import { connectMySQL } from "../config/database.js";
import {
  User,
  Asistente,
  Familiar,
  Especializacion,
  AsistenteEspecializacion,
  Disponibilidad,
  Servicio,
  Valoracion,
  Notificacion,
  Conversacion,
  MensajeSQL
} from "../models/index.js";

export const ejecutarSeed = async () => {
  try {
    console.log("🌱 Iniciando carga de datos de prueba (Seed)...");

    const sequelize = await connectMySQL();
    await sequelize.sync({ force: true }); // Reiniciar tablas para seed limpio

    // 1. Especializaciones sanitarias
    const especializacionesData = [
      { nombre: "Geriatría y Adultos Mayores", descripcion: "Cuidado integral y preventivo del adulto mayor.", icono: "bi-person-heart" },
      { nombre: "Enfermería Domiciliaria", descripcion: "Inyectables, curaciones, control de signos vitales.", icono: "bi-heart-pulse" },
      { nombre: "Kinesiología y Rehabilitación", descripcion: "Movilidad, fisioterapia motriz y ejercicios respiratorios.", icono: "bi-activity" },
      { nombre: "Estimulación Cognitiva y Alzheimer", descripcion: "Ejercicios de memoria, atención y acompañamiento en demencias.", icono: "bi-puzzle" },
      { nombre: "Cuidados Paliativos", descripcion: "Acompañamiento humanizado y control del confort.", icono: "bi-shield-plus" },
      { nombre: "Acompañamiento Terapéutico", descripcion: "Apoyo diario, paseos, trámites y vida social.", icono: "bi-people" },
      { nombre: "Control de Medicación y Nutrición", descripcion: "Administración estricta de tratamientos y dietas indicadas.", icono: "bi-capsule" }
    ];

    const espsCreadas = await Especializacion.bulkCreate(especializacionesData);
    console.log(`✅ ${espsCreadas.length} especializaciones creadas.`);

    // 2. Hash de contraseña base
    const passwordHash = await bcrypt.hash("123456", 10);
    const adminPasswordHash = await bcrypt.hash("Admin123!", 10);

    // 3. Crear Administrador
    await User.create({
      nombre: "Admin",
      apellido: "Principal",
      email: "admin@asistenciasanitaria.com",
      password: adminPasswordHash,
      rol: "admin",
      activo: true
    });

    // 4. Crear Asistentes Sanitarios
    const userAle = await User.create({
      nombre: "Alejandra",
      apellido: "Aguirre",
      email: "ale@gmail.com",
      password: passwordHash,
      rol: "asistente",
      activo: true
    });

    const astAle = await Asistente.create({
      usuario_id: userAle.id,
      telefono: "+54 3704 768538",
      descripcion: "Licenciada en Enfermería especializada en gerontología y cuidados continuos.",
      biografia: "Más de 7 años acompañando a familias en el cuidado respetuoso y profesional de adultos mayores. Vocación, paciencia y máxima responsabilidad.",
      foto: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500&auto=format&fit=crop&q=80",
      experiencia: "Hospital de Alta Complejidad (3 años) y atención particular domiciliaria (4 años).",
      anios_experiencia: 7,
      servicios_ofrecidos: "Control de signos vitales, administración de medicación, higiene y confort, movilización preventiva, curaciones.",
      tarifa_hora: 15.00,
      disponible: true,
      valoracion_promedio: 4.95,
      total_valoraciones: 12
    });

    const userCarlos = await User.create({
      nombre: "Carlos",
      apellido: "Benítez",
      email: "carlos.asistente@gmail.com",
      password: passwordHash,
      rol: "asistente",
      activo: true
    });

    const astCarlos = await Asistente.create({
      usuario_id: userCarlos.id,
      telefono: "+54 3704 112233",
      descripcion: "Kinesiólogo y Asistente en Rehabilitación Motriz.",
      biografia: "Especialista en recuperar la marcha, movilidad articular y prevención de caídas en personas mayores.",
      foto: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&auto=format&fit=crop&q=80",
      experiencia: "Centro de Fisiatría y Rehabilitación Motora (5 años).",
      anios_experiencia: 5,
      servicios_ofrecidos: "Ejercicios de rehabilitación motriz, transferencias de postura, caminatas asistidas, ejercicios respiratorios.",
      tarifa_hora: 18.00,
      disponible: true,
      valoracion_promedio: 4.80,
      total_valoraciones: 8
    });

    const userMaria = await User.create({
      nombre: "María Elena",
      apellido: "Fernández",
      email: "maria.asistente@gmail.com",
      password: passwordHash,
      rol: "asistente",
      activo: true
    });

    const astMaria = await Asistente.create({
      usuario_id: userMaria.id,
      telefono: "+54 3704 445566",
      descripcion: "Especialista en Acompañamiento y Estimulación en Alzheimer.",
      biografia: "Dedicada a brindar contención afectiva, ejercicios de memoria lúdicos y rutinas estructuradas que aportan calma y bienestar.",
      foto: "https://images.unsplash.com/photo-1594824813589-3250b73c242c?w=500&auto=format&fit=crop&q=80",
      experiencia: "Residencia Geriátrica San José (6 años) y cuidado domiciliario (4 años).",
      anios_experiencia: 10,
      servicios_ofrecidos: "Talleres de memoria, lectura guiada, paseos terapéuticos, asistencia en alimentación y medicación.",
      tarifa_hora: 20.00,
      disponible: true,
      valoracion_promedio: 5.00,
      total_valoraciones: 15
    });

    // 5. Vincular especializaciones a asistentes
    await AsistenteEspecializacion.bulkCreate([
      { asistente_id: astAle.id, especializacion_id: espsCreadas[0].id }, // Geriatría
      { asistente_id: astAle.id, especializacion_id: espsCreadas[1].id }, // Enfermería
      { asistente_id: astAle.id, especializacion_id: espsCreadas[6].id }, // Medicación
      { asistente_id: astCarlos.id, especializacion_id: espsCreadas[2].id }, // Kinesiología
      { asistente_id: astCarlos.id, especializacion_id: espsCreadas[0].id }, // Geriatría
      { asistente_id: astMaria.id, especializacion_id: espsCreadas[3].id }, // Alzheimer
      { asistente_id: astMaria.id, especializacion_id: espsCreadas[5].id }  // Acompañamiento
    ]);

    // 6. Horarios de disponibilidad
    const dias = [1, 2, 3, 4, 5]; // Lunes a Viernes
    for (const d of dias) {
      await Disponibilidad.create({
        asistente_id: astAle.id,
        dia_semana: d,
        hora_inicio: "08:00",
        hora_fin: "14:00",
        activo: true
      });
      await Disponibilidad.create({
        asistente_id: astCarlos.id,
        dia_semana: d,
        hora_inicio: "09:00",
        hora_fin: "17:00",
        activo: true
      });
      await Disponibilidad.create({
        asistente_id: astMaria.id,
        dia_semana: d,
        hora_inicio: "08:00",
        hora_fin: "16:00",
        activo: true
      });
    }

    // 7. Crear Usuarios Familiares
    const userLucas = await User.create({
      nombre: "Lucas",
      apellido: "Gómez",
      email: "lucas.familiar@gmail.com",
      password: passwordHash,
      rol: "familiar",
      activo: true
    });

    const famLucas = await Familiar.create({
      usuario_id: userLucas.id,
      telefono: "+54 3704 998877",
      direccion: "Av. 25 de Mayo 1240, Formosa",
      foto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80",
      notas_medicas_familiar: "Mi padre (82 años) requiere asistencia con higiene y supervisión de medicación para la presión."
    });

    const userValentina = await User.create({
      nombre: "Valentina",
      apellido: "Romero",
      email: "valentina.familiar@gmail.com",
      password: passwordHash,
      rol: "familiar",
      activo: true
    });

    const famValentina = await Familiar.create({
      usuario_id: userValentina.id,
      telefono: "+54 3704 334455",
      direccion: "Calle Rivadavia 450, Formosa",
      foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80",
      notas_medicas_familiar: "Mi madre necesita ejercicios de kinesiología para recuperar fuerza en las piernas."
    });

    // 8. Crear Servicios de prueba
    const fechaAyer = new Date(Date.now() - 86400000).toISOString().split("T")[0];
    const fechaManana = new Date(Date.now() + 86400000).toISOString().split("T")[0];
    const fechaSemana = new Date(Date.now() + 86400000 * 5).toISOString().split("T")[0];

    // Servicio Finalizado
    const srv1 = await Servicio.create({
      familiar_id: famLucas.id,
      asistente_id: astAle.id,
      fecha: fechaAyer,
      hora: "09:00",
      duracion_horas: 4,
      estado: "finalizado",
      descripcion: "Acompañamiento matutino, control de tensión y preparación de desayuno adaptado.",
      direccion: famLucas.direccion,
      precio_total: 60.00,
      notas_asistente: "El paciente se encontró muy animado y tomó su medicación a horario sin inconvenientes."
    });

    // Valoración del servicio finalizado
    await Valoracion.create({
      servicio_id: srv1.id,
      familiar_id: famLucas.id,
      asistente_id: astAle.id,
      puntuacion: 5,
      comentario: "Alejandra es una profesional increíble. Muy puntual, respetuosa y con un trato muy cálido hacia mi padre. Súper recomendada."
    });

    // Servicio Aceptado
    await Servicio.create({
      familiar_id: famValentina.id,
      asistente_id: astCarlos.id,
      fecha: fechaManana,
      hora: "10:30",
      duracion_horas: 2,
      estado: "aceptado",
      descripcion: "Sesión de movilidad articular y caminata asistida en el jardín.",
      direccion: famValentina.direccion,
      precio_total: 36.00
    });

    // Servicio Pendiente
    await Servicio.create({
      familiar_id: famLucas.id,
      asistente_id: astMaria.id,
      fecha: fechaSemana,
      hora: "15:00",
      duracion_horas: 3,
      estado: "pendiente",
      descripcion: "Sesión de estimulación de memoria y juegos didácticos.",
      direccion: famLucas.direccion,
      precio_total: 60.00
    });

    // 9. Conversaciones y Mensajes de Chat
    const conv1 = await Conversacion.create({
      familiar_usuario_id: userLucas.id,
      asistente_usuario_id: userAle.id,
      ultimo_mensaje: "¡Muchas gracias Alejandra por el servicio de hoy! Mi padre quedó encantado.",
      fecha_ultimo_mensaje: new Date()
    });

    await MensajeSQL.bulkCreate([
      {
        conversacion_id: conv1.id,
        emisor_id: userLucas.id,
        tipo: "TEXT",
        contenido: "Hola Alejandra, buenas tardes. Quería consultarte si tienes disponibilidad este jueves.",
        createdAt: new Date(Date.now() - 7200000)
      },
      {
        conversacion_id: conv1.id,
        emisor_id: userAle.id,
        tipo: "TEXT",
        contenido: "¡Hola Lucas! Sí, cuento con disponibilidad de 08:00 a 14:00. ¿A qué hora lo necesitarías?",
        createdAt: new Date(Date.now() - 3600000)
      },
      {
        conversacion_id: conv1.id,
        emisor_id: userLucas.id,
        tipo: "TEXT",
        contenido: "¡Muchas gracias Alejandra por el servicio de hoy! Mi padre quedó encantado.",
        createdAt: new Date()
      }
    ]);

    // 10. Notificaciones
    await Notificacion.bulkCreate([
      {
        usuario_id: userAle.id,
        tipo: "valoracion",
        titulo: "¡Nueva valoración de 5 estrellas!",
        mensaje: "Lucas Gómez ha calificado tu servicio: 'Alejandra es una profesional increíble...'",
        enlace: "/pages/asistente/dashboard.html",
        leida: false
      },
      {
        usuario_id: userLucas.id,
        tipo: "aceptado",
        titulo: "Solicitud confirmada",
        mensaje: "Alejandra Aguirre ha confirmado el servicio acordado.",
        enlace: "/pages/familiar/servicios.html",
        leida: true
      },
      {
        usuario_id: userCarlos.id,
        tipo: "solicitud",
        titulo: "Nueva solicitud de asistencia",
        mensaje: "Valentina Romero te ha enviado una solicitud de rehabilitación para mañana a las 10:30.",
        enlace: "/pages/asistente/servicios.html",
        leida: false
      }
    ]);

    console.log("🎉 Seed completado exitosamente!");
    console.log("👥 Usuarios de prueba creados:");
    console.log("   - Asistente: ale@gmail.com / 123456");
    console.log("   - Asistente: carlos.asistente@gmail.com / 123456");
    console.log("   - Asistente: maria.asistente@gmail.com / 123456");
    console.log("   - Familiar:  lucas.familiar@gmail.com / 123456");
    console.log("   - Familiar:  valentina.familiar@gmail.com / 123456");
    console.log("   - Admin:     admin@asistenciasanitaria.com / Admin123!");
  } catch (error) {
    console.error("❌ Error en seed:", error);
  }
};

// Si se ejecuta directamente desde CLI: node seed.js
export const seedDatabase = ejecutarSeed;

if (process.argv[1]?.includes("seed.js") || process.argv[1]?.endsWith("seed")) {
  ejecutarSeed().then(() => {
    console.log("✅ Proceso de Seed finalizado.");
    process.exit(0);
  }).catch((err) => {
    console.error("❌ Error en seed:", err);
    process.exit(1);
  });
}

export default ejecutarSeed;
