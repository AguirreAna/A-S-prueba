process.env.NODE_ENV = "test";
import http from "http";
import app from "../app.js";
import { connectMySQL } from "../src/config/database.js";
import { ejecutarSeed } from "../src/database/seed.js";

let server;
let baseUrl;

// Helper para hacer peticiones HTTP en ESM sin dependencias pesadas
const request = async (method, path, body = null, token = null) => {
  const url = `${baseUrl}${path}`;
  const headers = {
    "Content-Type": "application/json"
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const options = {
    method,
    headers
  };
  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(url, options);
  const json = await res.json().catch(() => null);
  return {
    status: res.status,
    body: json
  };
};

const runTests = async () => {
  console.log("\n🧪 =====================================================");
  console.log("  INICIANDO SUITE DE PRUEBAS AUTOMATIZADAS DE LA API");
  console.log("=====================================================\n");

  let testsPassed = 0;
  let testsFailed = 0;

  const assert = (condition, testName, extra = "") => {
    if (condition) {
      console.log(`  ✅ [PASS] ${testName}`);
      testsPassed++;
    } else {
      console.error(`  ❌ [FAIL] ${testName} - ${extra}`);
      testsFailed++;
    }
  };

  try {
    // 1. Inicializar base de datos y seed
    await connectMySQL();
    await ejecutarSeed();

    // 2. Levantar servidor temporal en puerto dinámico
    server = http.createServer(app);
    await new Promise((resolve) => {
      server.listen(0, () => {
        const port = server.address().port;
        baseUrl = `http://localhost:${port}`;
        console.log(`📡 Servidor de pruebas activo en ${baseUrl}\n`);
        resolve();
      });
    });

    // ----------------------------------------------------
    // TEST 1: Registro de Asistente Sanitario
    // ----------------------------------------------------
    const uniqueEmailAst = `test.asistente.${Date.now()}@gmail.com`;
    const resRegAst = await request("POST", "/api/auth/register", {
      nombre: "Martina",
      apellido: "Sosa",
      email: uniqueEmailAst,
      password: "Password123!",
      confirmPassword: "Password123!",
      rol: "asistente",
      telefono: "+54 3704 889900"
    });
    assert(resRegAst.status === 201 && resRegAst.body?.token && resRegAst.body?.user?.rol === "asistente", "Registro exitoso de Asistente Sanitario con teléfono obligatorio");

    // ----------------------------------------------------
    // TEST 2: Registro de Familiar (sin obligatoriedad de teléfono)
    // ----------------------------------------------------
    const uniqueEmailFam = `test.familiar.${Date.now()}@gmail.com`;
    const resRegFam = await request("POST", "/api/auth/register", {
      nombre: "Gonzalo",
      apellido: "Pérez",
      email: uniqueEmailFam,
      password: "Password123!",
      confirmPassword: "Password123!",
      rol: "familiar"
    });
    assert(resRegFam.status === 201 && resRegFam.body?.token && resRegFam.body?.user?.rol === "familiar", "Registro exitoso de Familiar sin teléfono obligatorio");

    // ----------------------------------------------------
    // TEST 3: Validación de Email Duplicado
    // ----------------------------------------------------
    const resDup = await request("POST", "/api/auth/register", {
      nombre: "Otro",
      apellido: "Usuario",
      email: uniqueEmailFam,
      password: "Password123!",
      rol: "familiar"
    });
    assert(resDup.status === 400 && resDup.body?.success === false, "Rechazo de registro con email ya existente");

    // ----------------------------------------------------
    // TEST 4: Login con credenciales válidas e inválidas
    // ----------------------------------------------------
    const resLoginValido = await request("POST", "/api/auth/login", {
      email: "ale@gmail.com",
      password: "123456"
    });
    assert(resLoginValido.status === 200 && resLoginValido.body?.token && resLoginValido.body?.user?.rol === "asistente", "Login correcto y generación de token JWT con rol");
    const tokenAsistente = resLoginValido.body.token;

    const resLoginFam = await request("POST", "/api/auth/login", {
      email: "lucas.familiar@gmail.com",
      password: "123456"
    });
    assert(resLoginFam.status === 200 && resLoginFam.body?.token && resLoginFam.body?.user?.rol === "familiar", "Login correcto de usuario Familiar");
    const tokenFamiliar = resLoginFam.body.token;

    const resLoginErr = await request("POST", "/api/auth/login", {
      email: "ale@gmail.com",
      password: "PasswordIncorrecto"
    });
    assert(resLoginErr.status === 401, "Rechazo de login con contraseña incorrecta");

    // ----------------------------------------------------
    // TEST 5: Autorización y Control de Acceso (RBAC)
    // ----------------------------------------------------
    // Familiar intentando acceder a ruta exclusiva de asistente (actualizar perfil de asistente)
    const resForbiddenFam = await request("PUT", "/api/asistentes/perfil", { descripcion: "Hack" }, tokenFamiliar);
    assert(resForbiddenFam.status === 403, "Familiar bloqueado (403) al intentar acceder a endpoints exclusivos de Asistente");

    // Petición sin token
    const resSinToken = await request("GET", "/api/auth/me");
    assert(resSinToken.status === 401, "Bloqueo (401) en rutas privadas cuando no se envía token");

    // ----------------------------------------------------
    // TEST 6: Listado y Filtros de Asistentes Sanitarios
    // ----------------------------------------------------
    const resListaAst = await request("GET", "/api/asistentes");
    assert(resListaAst.status === 200 && Array.isArray(resListaAst.body?.data) && resListaAst.body?.data.length >= 3, "Listar asistentes con información pública");

    const resDisponibles = await request("GET", "/api/asistentes/disponibles");
    assert(resDisponibles.status === 200 && Array.isArray(resDisponibles.body?.data), "Consulta de asistentes disponibles en tiempo real");

    // ----------------------------------------------------
    // TEST 7: Ciclo de Vida de Servicios (Solicitud -> Aceptación -> Finalización)
    // ----------------------------------------------------
    // Lucas (familiar) solicita servicio a Alejandra (asistente)
    const resCrearSrv = await request("POST", "/api/servicios", {
      asistente_id: 1, // Alejandra
      fecha: "2026-09-01",
      hora: "10:00",
      duracion_horas: 3,
      descripcion: "Acompañamiento y control de presión arterial",
      direccion: "Calle Falsa 123"
    }, tokenFamiliar);
    assert(resCrearSrv.status === 201 && resCrearSrv.body?.data?.estado === "pendiente", "Familiar crea solicitud de servicio con estado 'pendiente'");
    const srvId = resCrearSrv.body.data.id;

    // Alejandra (asistente) acepta el servicio
    const resAceptarSrv = await request("PUT", `/api/servicios/${srvId}/estado`, {
      estado: "aceptado"
    }, tokenAsistente);
    assert(resAceptarSrv.status === 200 && resAceptarSrv.body?.data?.estado === "aceptado", "Asistente acepta la solicitud de servicio");

    // Alejandra finaliza el servicio
    const resFinalizarSrv = await request("PUT", `/api/servicios/${srvId}/estado`, {
      estado: "finalizado"
    }, tokenAsistente);
    assert(resFinalizarSrv.status === 200 && resFinalizarSrv.body?.data?.estado === "finalizado", "Asistente marca el servicio como 'finalizado'");

    // ----------------------------------------------------
    // TEST 8: Sistema de Valoraciones y Reseñas
    // ----------------------------------------------------
    const resValoracion = await request("POST", "/api/valoraciones", {
      servicio_id: srvId,
      puntuacion: 5,
      comentario: "Excelente servicio brindado, súper recomendable."
    }, tokenFamiliar);
    assert(resValoracion.status === 201 && resValoracion.body?.data?.puntuacion === 5, "Familiar valora el servicio finalizado con 5 estrellas");

    // Intentar valorar el mismo servicio de nuevo (debe ser rechazado)
    const resValDuplicada = await request("POST", "/api/valoraciones", {
      servicio_id: srvId,
      puntuacion: 4
    }, tokenFamiliar);
    assert(resValDuplicada.status === 400, "Prevención de valoraciones duplicadas para el mismo servicio");

    // ----------------------------------------------------
    // TEST 9: Chat Privado Multimedia y Eliminación Lógica
    // ----------------------------------------------------
    // Obtener o crear conversación
    const resConv = await request("POST", "/api/chat/conversaciones", {
      asistenteId: 1
    }, tokenFamiliar);
    assert(resConv.status === 200 && resConv.body?.data?.id, "Obtener o crear conversación privada entre familiar y asistente");
    const convId = resConv.body.data.id;

    // Enviar mensaje de texto
    const resMsgText = await request("POST", `/api/chat/conversaciones/${convId}/mensajes`, {
      conversacion_id: convId,
      tipo: "TEXT",
      contenido: "Hola Alejandra, ¿recibiste los detalles del servicio?"
    }, tokenFamiliar);
    assert(resMsgText.status === 201 && resMsgText.body?.data?.id, "Enviar mensaje de texto en el chat");
    const msgId = resMsgText.body.data.id;

    // Enviar mensaje de ubicación
    const resMsgLoc = await request("POST", `/api/chat/conversaciones/${convId}/mensajes`, {
      conversacion_id: convId,
      tipo: "LOCATION",
      ubicacion: { lat: -26.1852, lng: -58.1754, direccion: "Av. 25 de Mayo 1240" }
    }, tokenFamiliar);
    assert(resMsgLoc.status === 201 && resMsgLoc.body?.data?.tipo === "LOCATION", "Enviar mensaje de tipo LOCATION");

    // Eliminar mensaje propio
    const resDelMsg = await request("DELETE", `/api/chat/mensajes/${msgId}`, null, tokenFamiliar);
    assert(resDelMsg.status === 200, "Eliminación lógica de mensaje propio por parte del emisor");

    // ----------------------------------------------------
    // TEST 10: Notificaciones y Marcado de Lectura
    // ----------------------------------------------------
    const resNotifs = await request("GET", "/api/notificaciones", null, tokenAsistente);
    assert(resNotifs.status === 200 && Array.isArray(resNotifs.body?.data) && resNotifs.body?.data.length > 0, "Consultar bandeja de notificaciones");

    if (resNotifs.body?.data?.[0]?.id) {
      const notifId = resNotifs.body.data[0].id;
      const resMarcar = await request("PUT", `/api/notificaciones/${notifId}/leida`, null, tokenAsistente);
      assert(resMarcar.status === 200 && resMarcar.body?.data?.leida === true, "Marcar notificación individual como leída");
    }

    console.log("\n=====================================================");
    console.log(`  RESUMEN DE PRUEBAS: ${testsPassed} Pasadas, ${testsFailed} Falladas`);
    console.log("=====================================================\n");

    if (testsFailed > 0) {
      throw new Error(`Fallaron ${testsFailed} pruebas.`);
    }
  } catch (error) {
    console.error("❌ Error en ejecución de pruebas:", error);
    process.exitCode = 1;
  } finally {
    if (server) {
      server.close();
    }
  }
};

runTests();
