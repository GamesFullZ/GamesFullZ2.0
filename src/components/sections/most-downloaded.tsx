"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { cn } from "@/lib/utils";

type Game = {
  title: string;
  downloads: string;
  imageUrl: string;
  href: string;
  badgeColor: string;
};

const GameCard = ({ game }: { game: Game }) => {
  return (
    <div className="flex-none snap-start py-3 px-1 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
      <Link
        href={game.href}
        className="block relative group w-36 h-56 md:w-[193px] md:h-[288px] rounded-2xl border-2 border-transparent shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)] hover:shadow-[0_0_15px_rgba(0,208,132,0.4)] hover:border-primary active:border-green-100 active:shadow-green-100 transition-all duration-300 overflow-hidden"
        title={game.title}
      >
        <Image
          src={game.imageUrl}
          alt={game.title}
          width={193}
          height={288}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-2 left-2 z-10 pointer-events-none">
          <span
            className={cn(
              "flex items-center gap-1.5 w-max px-2 h-5 text-xs md:text-sm font-semibold rounded-lg shadow-md text-white",
              game.badgeColor
            )}
          >
            <Download className="w-4 h-4" />
            {game.downloads}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
        <p className="absolute bottom-0 left-0 w-full z-10 font-bold text-xs md:text-sm line-clamp-3 p-4 text-white">
          {game.title}
        </p>
      </Link>
    </div>
  );
};

export default function MostDownloaded() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [items, setItems] = useState<Game[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/games?page=1&pageSize=50`, { cache: "no-store" });
        const json = await res.json();
        const list: any[] = json?.data?.games || [];
        // Sort by downloads desc and take top 10
        const sorted = [...list].sort((a, b) => (b.downloads || 0) - (a.downloads || 0)).slice(0, 10);
        const mapped: Game[] = sorted.map((g) => ({
          title: g.title,
          downloads: new Intl.NumberFormat().format(g.downloads || 0),
          imageUrl: g.coverUrl,
          href: `/juegos/${encodeURIComponent(g.slug || String(g.id))}`,
          badgeColor: "bg-black/70",
        }));
        if (active) setItems(mapped);
      } catch {
        if (active) setItems([]);
      }
    })();
    return () => { active = false; };
  }, []);

  const checkForScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
      const { scrollLeft, scrollWidth, clientWidth } = el;
      setCanScrollLeft(scrollLeft > 1);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      checkForScroll();
      el.addEventListener("scroll", checkForScroll);
      window.addEventListener("resize", checkForScroll);
      return () => {
        el.removeEventListener("scroll", checkForScroll);
        window.removeEventListener("resize", checkForScroll);
      };
    }
  }, [checkForScroll]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (el) {
      const scrollAmount = el.clientWidth * 0.8;
      el.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="max-w-7xl mx-auto w-full my-10 relative p-6 lg:p-10">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white text-base md:text-2xl font-semibold tracking-tight">
          Más descargados
        </h2>
        <Link
          href="/juegos"
          className="text-base md:text-2xl text-white hover:text-primary transition-colors duration-300"
        >
          Ver mas
        </Link>
      </div>
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar -mx-1"
        >
          {items.map((game, index) => (
            <GameCard key={`${game.title}-${index}`} game={game} />
          ))}
        </div>
        
        <button
          onClick={() => scroll("left")}
          disabled={!canScrollLeft}
          className="absolute top-1/2 -translate-y-1/2 -left-3 z-10 p-1 rounded-full text-white disabled:opacity-0 transition-opacity"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
        </button>
        <button
          onClick={() => scroll("right")}
          disabled={!canScrollRight}
          className="absolute top-1/2 -translate-y-1/2 -right-3 z-10 p-1 rounded-full text-white disabled:opacity-0 transition-opacity"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
        </button>

      </div>
    </section>
  );
}