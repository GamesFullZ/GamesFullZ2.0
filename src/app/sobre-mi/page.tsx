import Link from "next/link";
import ScrollReveal from "@/components/utils/scroll-reveal";

export default function SobreMiPage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollReveal />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 badge-blue-soft card-badge static relative mb-4 reveal-on-scroll">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-wider">Sobre mí</span>
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 reveal-on-scroll">
            Quién está detrás de <span className="text-primary">GamesFull</span>
          </h1>
          <p className="text-body-lg mb-8 reveal-on-scroll">
            Soy un apasionado de los videojuegos y la tecnología. Creé GamesFull con la misión de ofrecer
            una experiencia gamer clara, rápida y confiable para descubrir y disfrutar videojuegos sin
            complicaciones.
          </p>

          {/* Misión y valores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Misión</h3>
              <p className="text-muted-foreground">Crear la mejor experiencia gamer: contenido útil, descargas claras, fichas completas y una comunidad que se ayuda.</p>
            </div>
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Visión</h3>
              <p className="text-muted-foreground">Evolucionar hacia una plataforma social con recomendaciones personalizadas y herramientas para jugadores.</p>
            </div>
          </div>

          {/* Stack / Tecnologías */}
          <div className="mb-10 reveal-on-scroll">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Tecnologías</h2>
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-muted-foreground">
              <li className="glass-card p-3 border border-border">Next.js 15 + TypeScript</li>
              <li className="glass-card p-3 border border-border">Tailwind + Shadcn/UI</li>
              <li className="glass-card p-3 border border-border">Animaciones scroll</li>
              <li className="glass-card p-3 border border-border">Buenas prácticas UX</li>
              <li className="glass-card p-3 border border-border">Optimización imágenes</li>
              <li className="glass-card p-3 border border-border">Accesibilidad</li>
            </ul>
          </div>

          {/* Contacto rápido */}
          <div className="glass-card p-6 border border-border reveal-on-scroll">
            <h2 className="text-2xl font-semibold text-foreground mb-3">¿Hablamos?</h2>
            <p className="text-muted-foreground mb-4">Si tienes sugerencias o quieres colaborar, me encantará leerte.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contacto" className="btn-gamer">Contactar</Link>
              <Link href="/" className="btn-ghost">Volver al inicio</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}