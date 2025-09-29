"use client";

import { useState } from "react";

type Tipo = "problema" | "general" | "negocios";

export const ContactDynamicForm = () => {
  const [tipo, setTipo] = useState<Tipo>("problema");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulación de envío
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div className="glass-card p-6 md:p-8">
      <h2 className="text-2xl font-semibold text-foreground mb-6">Envíanos un mensaje</h2>

      {/* Selector de tipo */}
      <div className="mb-6 grid grid-cols-3 gap-2">
        {([
          { id: "problema", label: "Problema" },
          { id: "general", label: "General" },
          { id: "negocios", label: "Negocios" },
        ] as { id: Tipo; label: string }[]).map((opt) => {
          const active = tipo === opt.id;
          const activeClass = opt.id === "problema"
            ? "bg-gradient-to-r from-[var(--blue-electric)] to-[var(--blue-royal)] text-white shadow"
            : opt.id === "general"
            ? "bg-gradient-to-r from-[var(--color-red-accent)] to-[#c62828] text-white shadow"
            : "bg-gradient-to-r from-[var(--color-primary)] to-[#0b8f63] text-white shadow"; // negocios -> verde
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTipo(opt.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                active
                  ? activeClass
                  : "bg-input border border-border text-foreground/80 hover:bg-input/80"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Secciones dinámicas */}
        {tipo === "problema" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <label htmlFor="plataforma" className="block text-sm font-medium text-foreground mb-2">Plataforma</label>
              <select id="plataforma" name="plataforma" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated">
                <option value="pc">PC</option>
                <option value="steam">Steam</option>
                <option value="epic">Epic</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div>
              <label htmlFor="urlJuego" className="block text-sm font-medium text-foreground mb-2">URL del juego (si aplica)</label>
              <input id="urlJuego" name="urlJuego" type="url" placeholder="https://..." className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="tipoProblema" className="block text-sm font-medium text-foreground mb-2">Tipo de problema</label>
                <select id="tipoProblema" name="tipoProblema" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated">
                  <option value="instalacion">Instalación</option>
                  <option value="ejecucion">Ejecución</option>
                  <option value="descarga">Descarga</option>
                  <option value="otro">Otro</option>
                </select>
              </div>
              <div>
                <label htmlFor="severidad" className="block text-sm font-medium text-foreground mb-2">Severidad</label>
                <select id="severidad" name="severidad" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated">
                  <option value="alta">Alta</option>
                  <option value="media">Media</option>
                  <option value="baja">Baja</option>
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="descripcionProblema" className="block text-sm font-medium text-foreground mb-2">Describe tu problema</label>
              <textarea id="descripcionProblema" name="descripcionProblema" rows={6} placeholder="Incluye pasos, mensajes de error y lo que ya intentaste..." className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated resize-none" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="captura" className="block text-sm font-medium text-foreground mb-2">Enlace a captura/log (opcional)</label>
                <input id="captura" name="captura" type="url" placeholder="https://imgur.com/..." className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email de contacto</label>
                <input id="email" name="email" type="email" placeholder="tu@email.com" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
            </div>
          </div>
        )}

        {tipo === "general" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nombreGen" className="block text-sm font-medium text-foreground mb-2">Nombre</label>
                <input id="nombreGen" name="nombreGen" type="text" placeholder="Tu nombre" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
              <div>
                <label htmlFor="emailGen" className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input id="emailGen" name="emailGen" type="email" placeholder="tu@email.com" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
            </div>
            <div>
              <label htmlFor="temaGen" className="block text-sm font-medium text-foreground mb-2">Tema</label>
              <select id="temaGen" name="temaGen" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated">
                <option value="sugerencia">Sugerencia</option>
                <option value="agradecimiento">Agradecimiento</option>
                <option value="reporte">Reporte de error menor</option>
                <option value="otro">Otro</option>
              </select>
            </div>
            <div>
              <label htmlFor="mensajeGen" className="block text-sm font-medium text-foreground mb-2">Mensaje</label>
              <textarea id="mensajeGen" name="mensajeGen" rows={6} placeholder="Escribe tu mensaje..." className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated resize-none" />
            </div>
          </div>
        )}

        {tipo === "negocios" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nombreBiz" className="block text-sm font-medium text-foreground mb-2">Nombre</label>
                <input id="nombreBiz" name="nombreBiz" type="text" placeholder="Tu nombre" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
              <div>
                <label htmlFor="empresaBiz" className="block text-sm font-medium text-foreground mb-2">Empresa</label>
                <input id="empresaBiz" name="empresaBiz" type="text" placeholder="Nombre de la empresa" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="emailBiz" className="block text-sm font-medium text-foreground mb-2">Email</label>
                <input id="emailBiz" name="emailBiz" type="email" placeholder="contacto@empresa.com" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
              <div>
                <label htmlFor="paisBiz" className="block text-sm font-medium text-foreground mb-2">País</label>
                <input id="paisBiz" name="paisBiz" type="text" placeholder="México, España..." className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated" />
              </div>
            </div>
            <div>
              <label htmlFor="tipoColab" className="block text-sm font-medium text-foreground mb-2">Tipo de colaboración</label>
              <select id="tipoColab" name="tipoColab" className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated">
                <option value="patrocinio">Patrocinio</option>
                <option value="afiliados">Afiliados</option>
                <option value="publicidad">Publicidad</option>
                <option value="licencias">Licencias</option>
              </select>
            </div>
            <div>
              <label htmlFor="presupuesto" className="block text-sm font-medium text-foreground mb-2">Presupuesto estimado</label>
              <input id="presupuesto" name="presupuesto" type="range" min={0} max={100} defaultValue={50} className="w-full" />
              <div className="progress mt-2"><div className="progress-bar" style={{"--value":"50%"} as React.CSSProperties}></div></div>
            </div>
            <div>
              <label htmlFor="mensajeBiz" className="block text-sm font-medium text-foreground mb-2">Mensaje</label>
              <textarea id="mensajeBiz" name="mensajeBiz" rows={6} placeholder="Describe la propuesta, objetivos y tiempos..." className="w-full px-4 py-3 bg-input border border-border rounded-lg text-foreground focus-animated resize-none" />
            </div>
          </div>
        )}

        <button type="submit" className={`w-full btn-gamer ${loading ? "is-loading" : ""}`} disabled={loading}>
          {loading ? "Enviando..." : "Enviar mensaje"}
        </button>
      </form>
    </div>
  );
};

export default ContactDynamicForm;