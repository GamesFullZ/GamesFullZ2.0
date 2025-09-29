import Link from "next/link";
import ScrollReveal from "@/components/utils/scroll-reveal";

export default function OrigenWebPage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollReveal />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 badge-blue-soft card-badge static relative mb-4 reveal-on-scroll">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-wider">Origen web</span>
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 reveal-on-scroll">
            La historia y la tecnología detrás de <span className="text-primary">GamesFull</span>
          </h1>
          <p className="text-body-lg mb-8 reveal-on-scroll">
            GamesFull nació como un proyecto personal para centralizar juegos con fichas claras, descargas fiables y una
            experiencia moderna. Con el tiempo evolucionó hacia una plataforma enfocada en la comunidad y en el
            descubrimiento de juegos de calidad.
          </p>

          {/* Línea de tiempo */}
          <div className="mb-10">
            <h2 className="text-2xl font-semibold text-foreground mb-3 reveal-on-scroll">Evolución del proyecto</h2>
            <ol className="relative border-s border-border space-y-6">
              <li className="ms-6 reveal-on-scroll">
                <span className="absolute -start-3.5 mt-1.5 w-3 h-3 rounded-full bg-primary" />
                <h3 className="text-white font-semibold">2023 · Inicio</h3>
                <p className="text-muted-foreground">Primer prototipo estático en GitHub Pages con fichas básicas y enlaces manuales.</p>
              </li>
              <li className="ms-6 reveal-on-scroll">
                <span className="absolute -start-3.5 mt-1.5 w-3 h-3 rounded-full bg-primary/80" />
                <h3 className="text-white font-semibold">2024 · Rediseño</h3>
                <p className="text-muted-foreground">Nuevo diseño oscuro, tarjetas glass y secciones de "Últimos", "Más descargados" y colecciones.</p>
              </li>
              <li className="ms-6 reveal-on-scroll">
                <span className="absolute -start-3.5 mt-1.5 w-3 h-3 rounded-full bg-primary/60" />
                <h3 className="text-white font-semibold">2025 · Web v2</h3>
                <p className="text-muted-foreground">Migración a Next.js 15 + TypeScript, animaciones de scroll, y fichas con galería, rating y requisitos.</p>
              </li>
            </ol>
          </div>

          {/* Stack técnico */}
          <div className="mb-10 reveal-on-scroll">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Tecnología que impulsa la plataforma</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-card p-5 border border-border">
                <h3 className="text-white text-lg font-semibold mb-2">Frontend</h3>
                <p className="text-muted-foreground">Next.js 15, React Server Components, Tailwind CSS v4, Shadcn/UI.</p>
              </div>
              <div className="glass-card p-5 border border-border">
                <h3 className="text-white text-lg font-semibold mb-2">Experiencia</h3>
                <p className="text-muted-foreground">ScrollReveal propio, microinteracciones, optimización de imágenes y accesibilidad.</p>
              </div>
            </div>
          </div>

          {/* Roadmap breve */}
          <div className="glass-card p-6 border border-border mb-8 reveal-on-scroll">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Hoja de ruta</h2>
            <ul className="list-disc ps-5 text-muted-foreground grid gap-2">
              <li>Fichas enriquecidas: más capturas, mirrors y tabla técnica.</li>
              <li>Sección de comunidad con perfiles y recomendaciones.</li>
              <li>Buscador mejorado y categorías filtrables.</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 reveal-on-scroll">
            <Link href="/" className="btn-ghost">Volver al inicio</Link>
            <Link href="/sobre-mi" className="btn-gamer">Conocer al creador</Link>
          </div>
        </div>
      </div>
    </div>
  );
}