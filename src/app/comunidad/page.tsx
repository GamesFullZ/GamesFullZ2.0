import Link from "next/link";
import ScrollReveal from "@/components/utils/scroll-reveal";

export default function ComunidadPage() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollReveal />
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 badge-blue-soft card-badge static relative mb-4 reveal-on-scroll">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-xs uppercase tracking-wider">Comunidad</span>
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 reveal-on-scroll">
            Únete a la <span className="text-primary">comunidad</span> de GamesFull
          </h1>
          <p className="text-body-lg mb-8 reveal-on-scroll">
            Comparte recomendaciones, resuelve dudas y participa en eventos. Estamos construyendo un lugar seguro
            y útil para gamers como tú.
          </p>

          {/* Canales e invitaciones */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Discord</h3>
              <p className="text-muted-foreground mb-4">Charlas en vivo, soporte y salas por género.</p>
              <button className="btn-gamer w-full" disabled aria-disabled>
                Próximamente
              </button>
            </div>
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Telegram</h3>
              <p className="text-muted-foreground mb-4">Anuncios rápidos y actualizaciones de la web.</p>
              <button className="btn-gamer w-full" disabled aria-disabled>
                Próximamente
              </button>
            </div>
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Foros</h3>
              <p className="text-muted-foreground mb-4">Comparte guías, reseñas y soluciones.</p>
              <button className="btn-gamer w-full" disabled aria-disabled>
                Próximamente
              </button>
            </div>
          </div>

          {/* Normas y buenas prácticas */}
          <div className="glass-card p-6 border border-border mb-8 reveal-on-scroll">
            <h2 className="text-2xl font-semibold text-foreground mb-3">Normas básicas</h2>
            <ul className="list-disc ps-5 text-muted-foreground grid gap-2">
              <li>Respeto ante todo: nada de spam, insultos o contenido malicioso.</li>
              <li>Apoya con contexto: indica versión del juego, sistema y pasos probados.</li>
              <li>Créditos cuando corresponda: valora el trabajo de la comunidad.</li>
            </ul>
          </div>

          {/* Próximos eventos / participación */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Eventos</h3>
              <p className="text-muted-foreground">Sorteos, votaciones y retos mensuales.</p>
            </div>
            <div className="glass-card p-5 border border-border reveal-on-scroll">
              <h3 className="text-white text-lg font-semibold mb-2">Colabora</h3>
              <p className="text-muted-foreground">¿Tienes ideas o quieres moderar? ¡Me encantaría contar contigo!</p>
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-3 reveal-on-scroll">
            <Link href="/contacto" className="btn-gamer">Proponer una idea</Link>
            <Link href="/" className="btn-ghost">Volver al inicio</Link>
          </div>
        </div>
      </div>
    </div>
  );
}