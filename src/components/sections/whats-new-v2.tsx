import { Rocket, Stars, Images, Wrench, PlugZap } from "lucide-react";

export const WhatsNewV2 = () => {
  const items = [
  {
    icon: <Stars className="h-5 w-5 text-primary" />,
    title: "Nuevo dise\xF1o Verde v2",
    desc: "Paleta profunda, glassmorphism, gradientes 135° y microanimaciones."
  },
  {
    icon: <Wrench className="h-5 w-5 text-primary" />,
    title: "Fichas con requisitos",
    desc: "Mínimos y recomendados, info técnica y calificación visual."
  },
  {
    icon: <Images className="h-5 w-5 text-primary" />,
    title: "Galerías de capturas",
    desc: "Carrusel horizontal con imágenes optimizadas."
  },
  {
    icon: <PlugZap className="h-5 w-5 text-primary" />,
    title: "Contacto dinámico",
    desc: "Formularios según tipo: problema, general o negocios."
  },
  {
    icon: <Rocket className="h-5 w-5 text-primary" />,
    title: "Colecciones (próx.)",
    desc: "Sección de sagas y franquicias con diseño renovado."
  }];


  return (
    <div className="relative">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">Novedades de la Web v2</h2>
        <p className="text-muted-foreground mt-1">Lo último que hemos añadido para mejorar tu experiencia en GamesFull.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item, i) =>
        <div key={i} className="glass-card p-4 rounded-xl reveal-on-scroll">
            <div className="flex items-start gap-3">
              <div className="shrink-0 p-2 rounded-md bg-primary/10 border border-primary/20">{item.icon}</div>
              <div>
                <h3 className="text-base font-semibold text-foreground !whitespace-pre-line">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

};