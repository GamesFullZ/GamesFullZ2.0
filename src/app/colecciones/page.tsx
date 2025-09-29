import NavigationHeader from "@/components/sections/navigation-header";
import CollectionsGrid from "@/components/sections/collections-grid";
import Footer from "@/components/sections/footer";

export default function ColeccionesPage() {
  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="relative">
        {/* Hero Section for Collections */}
        <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center text-sm text-muted-foreground mb-4">
                  <span>Home</span>
                  <span className="mx-2">›</span>
                  <span>Colecciones</span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                  Sección de <span className="text-primary">Colecciones</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  Te ayudamos a encontrar tus títulos favoritos agrupados por franquicia. Explora colecciones únicas donde encontrarás desde juegos clásicos hasta los más novedosos de la saga del videojuego en cuestión disponible en GAMESFULL.
                </p>
              </div>
              
              {/* Categories sidebar */}
              <div className="hidden lg:block ml-8">
                <div className="bg-card rounded-lg p-6 w-64">
                  <h3 className="text-primary text-lg font-semibold mb-4">Ver categorías 🎮</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Todos los juegos ordenados por categorías.
                  </p>
                  {/* Robot character placeholder */}
                  <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-2xl">🤖</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <div className="container mx-auto px-4 py-8">
          <CollectionsGrid />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}