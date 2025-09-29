"use client";

import React, { useRef } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { Eye, ChevronLeft, ChevronRight } from 'lucide-react';

interface Collection {
  title: string;
  href: string;
  imageUrl: string;
  views: string;
}

const collectionsData: Collection[] = [
  {
    title: "Resident Evil",
    href: "/colecciones/resident-evil",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/resident-evil-1747665389414-thumbnail-13.jpg?",
    views: "67.5k",
  },
  {
    title: "Assassins Creed",
    href: "/colecciones/assassins-creed",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/assassin-creed-1747615863366-thumbnail-14.jpg?",
    views: "60.5k",
  },
  {
    title: "Batman",
    href: "/colecciones/batman",
    imageUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/batman-1747667518471-thumbnail-15.jpg?",
    views: "30.8k",
  },
];

export default function Collections() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.offsetWidth * 0.8;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="my-10 w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-white text-base md:text-2xl font-semibold tracking-tight">Colecciones · Próximamente</h2>
        <Link href="#" aria-disabled className="text-base md:text-2xl text-white/70 pointer-events-none cursor-not-allowed">
          Próximamente
        </Link>
      </div>
      
      <div className="relative">
        <div ref={scrollContainerRef} className="relative w-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar -mx-1">
          {collectionsData.map((collection, index) => (
            <div key={index} className="flex-none py-3 px-1.5 snap-start basis-full lg:basis-1/2">
              <Link href="#" aria-disabled className="relative group block w-full h-32 md:h-56 rounded-2xl overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-lg hover:shadow-primary/30 transition-shadow duration-300 pointer-events-none">
                <Image
                  src={collection.imageUrl}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-5 md:p-10 items-center text-center space-y-4">
                  <h3 className="text-white text-xl md:text-2xl font-semibold leading-none">{collection.title}</h3>
                  <span className="text-sm md:text-base text-white font-semibold py-3 px-10 bg-primary/60 rounded-xl mx-auto shadow-md shadow-black/30">
                    Próximamente
                  </span>
                </div>
                <span className="absolute top-4 left-4 z-10 flex cursor-default items-center text-xs text-white h-6 px-2 rounded-2xl bg-black/70 backdrop-blur-sm">
                  <Eye className="h-4 w-4 mr-2 text-primary" />
                  {collection.views}
                </span>
              </Link>
            </div>
          ))}
        </div>

        <button
            onClick={() => scroll('left')}
            aria-label="Previous collection"
            className="absolute top-1/2 -translate-y-1/2 -left-3 disabled:opacity-0 transition-opacity p-1.5 rounded-full bg-transparent text-white hover:bg-secondary z-10 lg:-left-5"
        >
            <ChevronLeft className="h-5 w-5" />
        </button>
        <button
            onClick={() => scroll('right')}
            aria-label="Next collection"
            className="absolute top-1/2 -translate-y-1/2 -right-3 disabled:opacity-0 transition-opacity p-1.5 rounded-full bg-transparent text-white hover:bg-secondary z-10 lg:-right-5"
        >
            <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}