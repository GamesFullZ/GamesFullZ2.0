import NavigationHeader from "@/components/sections/navigation-header";
import HeroSection from "@/components/sections/hero-section";
import Footer from "@/components/sections/footer";
import Link from "next/link";
import ScrollReveal from "@/components/utils/scroll-reveal";
import { WhatsNewV2 } from "@/components/sections/whats-new-v2";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="relative">
        <ScrollReveal />
        <section id="hero-section" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/20" />
          <div className="relative container mx-auto px-4 py-20">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6 reveal-on-scroll">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span className="text-primary text-sm font-medium !whitespace-pre-line">Nueva V2 MUCHACHOS</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight reveal-on-scroll">
                Tu Destino Gaming
                <span className="block text-primary">Definitivo</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed reveal-on-scroll">
                Descubre, descarga y disfruta de los mejores juegos. Una experiencia gaming 
                sin límites te espera en GamesFull.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 reveal-on-scroll">
                <Link href="/juegos" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105 shadow-lg shadow-primary/25">
                  Explorar Juegos
                </Link>
                <a
                  href="/api/download-zip"
                  className="btn-gamer btn-download--green px-8 py-4 text-lg"
                >
                  Descargar .zip del proyecto
                </a>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-[floaty_6s_ease-in-out_infinite]"></div>
            <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-[floaty_8s_ease-in-out_infinite]"></div>
          </div>
        </section>

        {/* Info Cards: Sobre mí, Origen web, Comunidad */}
        <section id="info-cards" className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors reveal-on-scroll">
              <h3 className="text-white text-xl font-semibold mb-2">Sobre mí</h3>
              <p className="text-muted-foreground mb-4">Conoce quién está detrás de GamesFull y la misión de crear la mejor experiencia gamer.</p>
              <Link href="/sobre-mi" className="text-primary font-medium hover:underline">Saber más →</Link>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors reveal-on-scroll">
              <h3 className="text-white text-xl font-semibold mb-2">Origen web</h3>
              <p className="text-muted-foreground mb-4">La historia del proyecto, su evolución y la tecnología que impulsa la plataforma.</p>
              <Link href="/origen-web" className="text-primary font-medium hover:underline">Ver historia →</Link>
            </div>
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors reveal-on-scroll">
              <h3 className="text-white text-xl font-semibold mb-2">Comunidad</h3>
              <p className="text-muted-foreground mb-4">Únete a la comunidad para compartir recomendaciones, resolver dudas y participar.</p>
              <Link href="/comunidad" className="text-primary font-medium hover:underline">Unirme →</Link>
            </div>
          </div>
        </section>

        <section id="whats-new-v2" className="container mx-auto px-4 py-12 reveal-on-scroll">
          <WhatsNewV2 />
        </section>
      </main>
      
      <Footer />
    </div>);

}