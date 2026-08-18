import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bot, Send, User, Info, Sparkles } from "lucide-react";

export const ConsultaPublica = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "👋 ¡Hola! Bienvenido a Asistencia Sanitaria. Soy tu asistente virtual de orientación para cuidados de adultos mayores. ¿En qué podemos orientarte hoy?",
      time: "Justo ahora"
    }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const knowledgeBase = {
    funciona: "Nuestra plataforma conecta directamente a familias con profesionales y asistentes sanitarios verificados. Puedes explorar sus perfiles, consultar tarifas, disponibilidad horaria y coordinar turnos domiciliarios.",
    especialidades: "Disponemos de profesionales especializados en Geriatría, Enfermería domiciliaria, Kinesiología motriz, estimulación en Alzheimer/demencias y cuidados paliativos.",
    contacto: "Para contactar a un asistente de forma privada, regístrate como Familiar, busca el profesional en el directorio y presiona 'Enviar Mensaje' para abrir el chat en vivo.",
    precios: "Cada asistente define libremente su tarifa por hora (usualmente entre $15 y $25 USD/hora). Puedes consultar el precio exacto en la tarjeta de cada profesional.",
    default: "Gracias por tu consulta. Si necesitas asistencia personalizada inmediata, te recomendamos registrarte como Familiar o comunicarte a nuestro WhatsApp institucional (+54 3704 768538)."
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: query,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    // Respuesta del bot
    setTimeout(() => {
      const q = query.toLowerCase();
      let reply = knowledgeBase.default;

      if (q.includes("funciona") || q.includes("servicio") || q.includes("plataforma")) {
        reply = knowledgeBase.funciona;
      } else if (q.includes("especialidad") || q.includes("enfermer") || q.includes("kinesio") || q.includes("alzheimer")) {
        reply = knowledgeBase.especialidades;
      } else if (q.includes("contacto") || q.includes("hablar") || q.includes("contratar") || q.includes("asistente")) {
        reply = knowledgeBase.contacto;
      } else if (q.includes("precio") || q.includes("tarifa") || q.includes("costo") || q.includes("cuanto")) {
        reply = knowledgeBase.precios;
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: `🤖 ${reply}`,
          time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
    }, 600);
  };

  return (
    <div className="app-container" style={{ maxWidth: "800px" }}>
      
      <div className="glass-card" style={{ overflow: "hidden" }}>
        
        {/* Header */}
        <div style={{ background: "var(--primary)", color: "#fff", padding: "1.25rem 1.75rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
            <div style={{ background: "#ffffff", color: "var(--primary)", width: "42px", height: "42px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bot size={24} />
            </div>
            <div>
              <h2 style={{ fontSize: "1.15rem", fontWeight: "700", color: "#fff" }}>Orientación y Consulta Pública</h2>
              <span style={{ fontSize: "0.75rem", opacity: 0.9 }}>Asistente Virtual 24/7 (Canal público)</span>
            </div>
          </div>
          <Link to="/registrar?rol=familiar" className="btn btn-sm" style={{ background: "#ffffff", color: "var(--primary)" }}>
            Registrarse
          </Link>
        </div>

        {/* Disclaimer */}
        <div style={{ background: "var(--warning-light)", borderBottom: "1px solid #fde68a", padding: "0.75rem 1.5rem", display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.825rem", color: "#92400e" }}>
          <Info size={18} />
          <span>Este canal es para <strong>orientación general</strong>. Para coordinar servicios y turnos privados, por favor inicia sesión o crea una cuenta.</span>
        </div>

        {/* Chat Window */}
        <div className="chat-messages-area" style={{ height: "420px" }}>
          {messages.map(m => (
            <div
              key={m.id}
              className={`chat-bubble ${m.sender === "user" ? "chat-bubble-me" : "chat-bubble-other"}`}
            >
              <div>{m.text}</div>
              
              {m.id === 1 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.75rem" }}>
                  <button onClick={() => handleSend("¿Cómo funciona el servicio?")} className="btn btn-sm btn-secondary" style={{ fontSize: "0.75rem" }}>
                    ¿Cómo funciona?
                  </button>
                  <button onClick={() => handleSend("¿Qué especialidades ofrecen?")} className="btn btn-sm btn-secondary" style={{ fontSize: "0.75rem" }}>
                    Especialidades
                  </button>
                  <button onClick={() => handleSend("¿Cuáles son los costos y tarifas?")} className="btn btn-sm btn-secondary" style={{ fontSize: "0.75rem" }}>
                    Costos y tarifas
                  </button>
                  <button onClick={() => handleSend("¿Cómo contacto a un asistente?")} className="btn btn-sm btn-secondary" style={{ fontSize: "0.75rem" }}>
                    ¿Cómo contratar?
                  </button>
                </div>
              )}

              <div className="chat-meta">
                <span>{m.time}</span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          style={{ padding: "1rem 1.25rem", background: "#ffffff", borderTop: "1px solid var(--gray-300)", display: "flex", gap: "0.75rem" }}
        >
          <input
            type="text"
            className="form-control"
            placeholder="Escribe tu consulta aquí..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: "0 1.5rem" }}>
            <Send size={18} />
          </button>
        </form>

      </div>

    </div>
  );
};
