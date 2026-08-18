import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";

// Vistas Públicas
import { Home } from "./pages/public/Home";
import { ConsultaPublica } from "./pages/public/ConsultaPublica";
import { Login } from "./pages/public/Login";
import { Register } from "./pages/public/Register";
import { Informacion } from "./pages/public/Informacion";
import { Contacto } from "./pages/public/Contacto";

// Vistas Asistente
import { DashboardAsistente } from "./pages/asistente/DashboardAsistente";
import { PerfilAsistente } from "./pages/asistente/PerfilAsistente";
import { Disponibilidad } from "./pages/asistente/Disponibilidad";
import { ServiciosAsistente } from "./pages/asistente/ServiciosAsistente";
import { MensajesAsistente } from "./pages/asistente/MensajesAsistente";
import { NotificacionesAsistente } from "./pages/asistente/NotificacionesAsistente";

// Vistas Familiar
import { DashboardFamiliar } from "./pages/familiar/DashboardFamiliar";
import { DirectorioAsistentes } from "./pages/familiar/DirectorioAsistentes";
import { AsistenteDetalle } from "./pages/familiar/AsistenteDetalle";
import { MisServicios } from "./pages/familiar/MisServicios";
import { MensajesFamiliar } from "./pages/familiar/MensajesFamiliar";
import { NotificacionesFamiliar } from "./pages/familiar/NotificacionesFamiliar";
import { PerfilFamiliar } from "./pages/familiar/PerfilFamiliar";

export function App() {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/consulta" element={<ConsultaPublica />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registrar" element={<Register />} />
          <Route path="/informacion" element={<Informacion />} />
          <Route path="/contacto" element={<Contacto />} />

          {/* Rutas Protegidas de Asistente Sanitario */}
          <Route element={<ProtectedRoute allowedRoles={["asistente"]} />}>
            <Route path="/asistente/dashboard" element={<DashboardAsistente />} />
            <Route path="/asistente/perfil" element={<PerfilAsistente />} />
            <Route path="/asistente/disponibilidad" element={<Disponibilidad />} />
            <Route path="/asistente/servicios" element={<ServiciosAsistente />} />
            <Route path="/asistente/mensajes" element={<MensajesAsistente />} />
            <Route path="/asistente/notificaciones" element={<NotificacionesAsistente />} />
          </Route>

          {/* Rutas Protegidas de Familiar / Tutor */}
          <Route element={<ProtectedRoute allowedRoles={["familiar"]} />}>
            <Route path="/familiar/dashboard" element={<DashboardFamiliar />} />
            <Route path="/familiar/asistentes" element={<DirectorioAsistentes />} />
            <Route path="/familiar/asistentes/:id" element={<AsistenteDetalle />} />
            <Route path="/familiar/servicios" element={<MisServicios />} />
            <Route path="/familiar/mensajes" element={<MensajesFamiliar />} />
            <Route path="/familiar/notificaciones" element={<NotificacionesFamiliar />} />
            <Route path="/familiar/perfil" element={<PerfilFamiliar />} />
          </Route>

          {/* Redirección por defecto */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
