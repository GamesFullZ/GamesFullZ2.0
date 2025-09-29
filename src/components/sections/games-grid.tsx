"use client";

import React, { useState, useMemo } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from "framer-motion";

interface Game {
  id: string;
  title: string;
  href: string;
  imageUrl: string;
  status?: 'nuevo' | 'actualizado';
  downloads?: string;
  views?: string;
}

interface GamesGridProps {
  games?: Game[];
  itemsPerPage?: number;
  showSortFilter?: boolean;
  searchQuery?: string | null;
}

const gamesData: Game[] = [
  {
    id: '1',
    title: 'Gears of War Reloaded',
    href: '/juegos/1',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/pacman-world-2-repac-1759011422374-193x288-4.jpg?",
    status: 'nuevo',
  },
  {
    id: '2',
    title: 'Metal Gear Solid Snake Eater 2025 Deluxe Edition',
    href: '/juegos/2',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hades-ii-1758827848134-193x288-5.jpg?",
    status: 'actualizado',
  },
  {
    id: '3',
    title: 'Call of Duty Modern Warfare III',
    href: '/juegos/3',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/silent-hill-f-deluxe-edition-1758647244596-193x288-6.jpg?",
    status: 'nuevo',
  },
  {
    id: '4',
    title: 'Call of Duty Modern Warfare II',
    href: '/juegos/4',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/stellaris-galaxy-edition-1935-poster-193x288-7.jpg?",
    status: 'actualizado',
  },
  {
    id: '5',
    title: 'Call of Duty Black Ops 6',
    href: '/juegos/5',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/grand-theft-auto-v-1006-poster-193x288-8.jpg?",
    status: 'nuevo',
  },
  {
    id: '6',
    title: 'Grand Theft Auto V',
    href: '/juegos/6',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/God-of-War-193x288-9.jpg?",
    downloads: '356.1k',
  },
  {
    id: '7',
    title: 'God of War',
    href: '/juegos/7',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Red-Dead-Redemption-2-193x288-10.jpg?",
    views: '748.5k',
  },
  {
    id: '8',
    title: 'Red Dead Redemption 2',
    href: '/juegos/8',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Days-Gone-193x288-11.jpg?",
    downloads: '289.3k',
  },
  {
    id: '9',
    title: 'Days Gone',
    href: '/juegos/9',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Cyberpunk-2077-193x288-12.jpg?",
    views: '512.8k',
  },
  {
    id: '10',
    title: 'Cyberpunk 2077',
    href: '/juegos/10',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/pacman-world-2-repac-1759011422374-193x288-4.jpg?",
    status: 'actualizado',
  },
  {
    id: '11',
    title: 'Assassins Creed Valhalla',
    href: '/juegos/11',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hades-ii-1758827848134-193x288-5.jpg?",
    status: 'nuevo',
  },
  {
    id: '12',
    title: 'Spider-Man Miles Morales',
    href: '/juegos/12',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/silent-hill-f-deluxe-edition-1758647244596-193x288-6.jpg?",
    downloads: '156.7k',
  },
  {
    id: '13',
    title: 'Horizon Zero Dawn',
    href: '/juegos/13',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/stellaris-galaxy-edition-1935-poster-193x288-7.jpg?",
    views: '423.2k',
  },
  {
    id: '14',
    title: 'The Last of Us Part II',
    href: '/juegos/14',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/grand-theft-auto-v-1006-poster-193x288-8.jpg?",
    status: 'actualizado',
  },
  {
    id: '15',
    title: 'Resident Evil 4 Remake',
    href: '/juegos/15',
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/God-of-War-193x288-9.jpg?",
    downloads: '892.3k',
  },
];

export default function GamesGrid({ games = gamesData, itemsPerPage = 10, showSortFilter = true, searchQuery }: GamesGridProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('Recien actualizados');
  
  // Filter games based on search query
  const filteredGames = useMemo(() => {
    if (!searchQuery) return games;
    
    const query = searchQuery.toLowerCase();
    return games.filter(game => 
      game.title.toLowerCase().includes(query)
    );
  }, [games, searchQuery]);
  
  const totalPages = Math.ceil(filteredGames.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentGames = filteredGames.slice(startIndex, startIndex + itemsPerPage);

  // Reset pagination when search query changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getVisiblePages = () => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots.filter((page, index, arr) => arr.indexOf(page) === index);
  };

  const visiblePages = totalPages > 1 ? getVisiblePages() : [];

  // No results found
  if (searchQuery && filteredGames.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎮</div>
        <h3 className="text-xl font-semibold text-foreground mb-2">
          No se encontraron juegos
        </h3>
        <p className="text-muted-foreground mb-4">
          No hay juegos que coincidan con "{searchQuery}"
        </p>
        <p className="text-sm text-muted-foreground">
          Intenta con otro término de búsqueda
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Sort/Filter Section */}
      {showSortFilter && (
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <span className="text-foreground text-sm">Ordenar por:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-card border border-border text-foreground px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="Recien actualizados">Recien actualizados</option>
              <option value="Más populares">Más populares</option>
              <option value="Más descargados">Más descargados</option>
              <option value="Alfabético">Alfabético</option>
            </select>
          </div>
          <div className="text-sm text-muted-foreground">
            {searchQuery ? `${filteredGames.length} juegos encontrados` : `${filteredGames.length} juegos total`}
          </div>
        </div>
      )}

      {/* Games Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
        {currentGames.map((game) => (
          <Link
            key={game.id}
            href={game.href}
            className="group block relative"
          >
            <motion.div
              whileHover={{ y: -4, scale: 1.03 }}
              whileTap={{ scale: 0.97, rotate: -0.3 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
            >
              <div className="aspect-[193/288] relative">
                <Image
                  src={game.imageUrl}
                  alt={game.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                />

                {/* Shine effect */}
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full transition-transform duration-700" />
                
                {/* Status Badge */}
                {game.status && (
                  <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${
                    game.status === 'nuevo' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-warning text-black'
                  }`}>
                    {game.status}
                  </div>
                )}

                {/* Downloads/Views Badge */}
                {(game.downloads || game.views) && (
                  <div className="absolute top-2 left-2 flex items-center bg-black/70 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
                    <Eye className="w-3 h-3 mr-1 text-primary" />
                    {game.downloads || game.views}
                  </div>
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              
              <div className="p-3">
                <h3 className="text-foreground text-sm font-medium line-clamp-2 leading-tight">
                  {searchQuery ? (
                    <span dangerouslySetInnerHTML={{
                      __html: game.title.replace(
                        new RegExp(`(${searchQuery})`, 'gi'),
                        '<mark class="bg-primary/30 text-primary">$1</mark>'
                      )
                    }} />
                  ) : (
                    game.title
                  )}
                </h3>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 py-8">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-card border border-border text-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Page Numbers */}
          {visiblePages.map((page, index) => (
            <React.Fragment key={index}>
              {page === '...' ? (
                <span className="px-3 py-2 text-muted-foreground">...</span>
              ) : (
                <button
                  onClick={() => handlePageChange(page as number)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border text-foreground hover:bg-secondary'
                  }`}
                >
                  {page}
                </button>
              )}
            </React.Fragment>
          ))}

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center justify-center w-10 h-10 rounded-lg bg-card border border-border text-foreground hover:bg-secondary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
      
      {searchQuery && (
        <div className="text-center py-4">
          <p className="text-sm text-muted-foreground">
            Página {currentPage} de {totalPages} - Mostrando {currentGames.length} de {filteredGames.length} resultados
          </p>
        </div>
      )}
    </div>
  );
}