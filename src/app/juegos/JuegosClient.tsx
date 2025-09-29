"use client";

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import NavigationHeader from "@/components/sections/navigation-header";
import GamesGrid from "@/components/sections/games-grid";
import Footer from "@/components/sections/footer";
import { recursos } from "@/data/data";

export const JuegosClient = () => {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search');

  const [games, setGames] = useState<any[] | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    try {
      const formatCompact = (n?: number) => {
        if (typeof n !== 'number') return undefined;
        if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
        if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
        return String(n);
      };

      const mapped = recursos
        .filter(r => r.tipo === 'juego')
        .filter(r => !/silksong/i.test(r.nombre))
        .map((r) => ({
          id: String(r.id),
          title: r.nombre,
          href: `/juegos/${r.id}`,
          imageUrl: r.imagen,
          downloads: formatCompact(r.downloads),
        }));

      setGames(mapped);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  const subtitle = useMemo(() => (
    searchQuery 
      ? `Mostrando resultados de búsqueda para "${searchQuery}". Usa la lupa para realizar otra búsqueda.`
      : "En esta sección se muestran todos los juegos disponibles en Gamesfull. También puedes buscar juegos por categorías."
  ), [searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      <main className="relative">
        <section className="bg-gradient-to-b from-secondary/50 to-background py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center text-sm text-muted-foreground mb-4">
                  <span>Home</span>
                  <span className="mx-2">›</span>
                  <span>Juegos</span>
                  {searchQuery && (
                    <>
                      <span className="mx-2">›</span>
                      <span>Búsqueda: "{searchQuery}"</span>
                    </>
                  )}
                </div>
                <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
                  {searchQuery ? (
                    <>Resultados para <span className="text-primary">"{searchQuery}"</span></>
                  ) : (
                    <>Todos los <span className="text-primary">Juegos</span></>
                  )}
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  {subtitle}
                </p>
              </div>
              <div className="hidden lg:block ml-8">
                <div className="bg-card rounded-lg p-6 w-64">
                  <h3 className="text-primary text-lg font-semibold mb-4">Ver categorías 🎮</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Todos los juegos ordenados por categorías.
                  </p>
                  <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto">
                    <span className="text-2xl">🤖</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="container mx-auto px-4 py-8">
          {loading && (
            <div className="text-center text-sm text-muted-foreground py-8">Cargando juegos…</div>
          )}
          {Array.isArray(games) && games.length > 0 && (
            <GamesGrid games={games} searchQuery={searchQuery} />
          )}
          {Array.isArray(games) && games.length === 0 && !loading && (
            <div className="text-center text-sm text-muted-foreground py-8">No hay juegos para mostrar.</div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default JuegosClient;