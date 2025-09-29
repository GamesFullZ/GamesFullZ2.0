"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';

type Game = {
  title: string;
  views: string;
  imageUrl: string;
  link: string;
};

// Data based on <content> and <assets> for "Más visitados"
const games: Game[] = [
  {
    title: "God of War",
    views: "748.5k",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/God-of-War-193x288-9.jpg?",
    link: "/juegos/god-of-war-elamigos"
  },
  {
    title: "Grand Theft Auto V",
    views: "719.4k",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/grand-theft-auto-v-1006-poster-193x288-8.jpg?",
    link: "/juegos/grand-theft-auto-v-elamigos"
  },
  {
    title: "Days Gone Remastered",
    views: "710.3k",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Days-Gone-193x288-11.jpg?",
    link: "/juegos/days-gone-elamigos"
  },
  {
    title: "Cyberpunk 2077",
    views: "641.0k",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/Cyberpunk-2077-193x288-12.jpg?",
    link: "/juegos/cyberpunk-2077-elamigos"
  },
];

// Repeating games to ensure the list is scrollable, as seen in screenshots.
const displayGames = [...games, ...games, ...games.slice(0, 2)];


const GameCard = ({ game }: { game: Game }) => {
  return (
    <div className="flex-none snap-start py-3 px-1">
      <Link 
        href={game.link} 
        className="block relative group w-36 h-56 md:w-48 md:h-72 rounded-2xl border-2 border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_0_15px_theme(colors.primary/0.5)] hover:border-primary transition-all duration-300 overflow-hidden"
      >
        <div className="absolute top-2 left-2 z-10 flex items-center text-sm bg-white text-black font-semibold py-1 px-2 rounded-xl">
          <Eye className="w-4 h-4 mr-1 text-black"/>
          <span>{game.views}</span>
        </div>
        <Image
          src={game.imageUrl}
          alt={game.title}
          width={192}
          height={288}
          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none"></div>
        <p className="absolute bottom-0 left-0 w-full z-10 font-bold text-xs lg:text-sm line-clamp-3 text-white px-4 mb-4">
          {game.title}
        </p>
      </Link>
    </div>
  );
};


export default function MostVisitedSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<Game[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/games?page=1&pageSize=50`, { cache: 'no-store' });
        const json = await res.json();
        const list: any[] = json?.data?.games || [];
        const sorted = [...list].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 12);
        const mapped: Game[] = sorted.map((g) => ({
          title: g.title,
          views: new Intl.NumberFormat().format(g.views || 0),
          imageUrl: g.coverUrl,
          link: `/juegos/${encodeURIComponent(g.slug || String(g.id))}`,
        }));
        if (active) setItems(mapped);
      } catch {
        if (active) setItems([]);
      }
    })();
    return () => { active = false; };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      scrollRef.current.scrollBy({ 
        left: direction === 'left' ? -scrollAmount : scrollAmount, 
        behavior: 'smooth' 
      });
    }
  };

  return (
    <section className="my-10">
      <div className="container mx-auto relative group/carousel">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-white text-base md:text-2xl font-semibold tracking-tight">
            Más visitados
          </h2>
          <Link href="/juegos" className="text-base md:text-lg text-secondary-foreground hover:text-primary transition-colors duration-300">
            Ver mas
          </Link>
        </div>
        
        <div
            ref={scrollRef}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
            {items.map((game, index) => (
              <GameCard key={`${game.title}-${index}`} game={game} />
            ))}
        </div>

        <button
            onClick={() => scroll('left')}
            aria-label="Scroll Left"
            className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-secondary/80 hover:bg-secondary text-white rounded-full w-10 h-10 items-center justify-center transition-opacity duration-300 opacity-0 group-hover/carousel:opacity-100 disabled:opacity-0 hidden md:flex"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
            onClick={() => scroll('right')}
            aria-label="Scroll Right"
            className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 z-20 bg-secondary/80 hover:bg-secondary text-white rounded-full w-10 h-10 items-center justify-center transition-opacity duration-300 opacity-0 group-hover/carousel:opacity-100 disabled:opacity-0 hidden md:flex"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}