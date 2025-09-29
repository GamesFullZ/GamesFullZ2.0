"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

type Slide = {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
};

const NavButton = React.forwardRef<
  HTMLButtonElement,
  { direction: 'prev' | 'next'; className?: string }
>(({ direction, className, ...props }, ref) => {
  const isPrev = direction === 'prev';
  const Icon = isPrev ? ChevronLeft : ChevronRight;
  const positionClass = isPrev ? "-left-3" : "-right-3";
  const Component = isPrev ? CarouselPrevious : CarouselNext;
  
  return (
    <Component
      ref={ref}
      className={cn(
        "absolute top-1/2 -translate-y-1/2 transform rounded-full h-auto w-auto p-1.5",
        "border-none bg-transparent text-white",
        "hover:bg-white/10 hover:text-white",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
        "transition-colors",
        positionClass,
        className
      )}
      {...props}
    >
      <Icon className="h-5 w-5" />
    </Component>
  );
});
NavButton.displayName = "NavButton";

export default function HeroSection() {
  const [slides, setSlides] = React.useState<Slide[]>([]);

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(`/api/games?page=1&pageSize=5`, { cache: "no-store" });
        const json = await res.json();
        const list: any[] = json?.data?.games || [];
        // Prefer recently updated or most viewed
        const sorted = [...list]
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
          .slice(0, 2);
        const mapped: Slide[] = sorted.map((g) => ({
          title: g.title,
          description: g.description || "Descubre todos los detalles, requisitos y capturas de este juego.",
          imageUrl: g.coverUrl,
          link: `/juegos/${encodeURIComponent(g.slug || String(g.id))}`,
        }));
        if (active) setSlides(mapped);
      } catch {
        if (active) setSlides([]);
      }
    })();
    return () => { active = false; };
  }, []);

  return (
    <section className="mx-auto my-10 w-full max-w-7xl px-5 lg:px-10">
      <Carousel
        className="relative w-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="relative flex h-64 w-full flex-col justify-end overflow-hidden rounded-2xl p-10 md:h-[350px]">
                <Image
                  src={slide.imageUrl}
                  alt={slide.title}
                  fill
                  className="object-cover -z-10"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
                <div className="absolute inset-0 -z-[5] bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
                <div className="w-full text-center lg:w-7/12 lg:text-left">
                  <h3 className="pointer-events-none text-2xl font-bold text-foreground line-clamp-1 md:text-4xl">
                    {slide.title}
                  </h3>
                  <p className="pointer-events-none mt-4 mb-10 text-sm text-foreground line-clamp-3 md:text-base">
                    {slide.description}
                  </p>
                  <Link
                    href={slide.link}
                    className="inline-block w-max rounded-xl bg-primary py-3 px-5 text-sm font-semibold text-primary-foreground shadow-[0_4px_12px_rgba(0,0,0,0.3)] transition hover:bg-primary/90 hover:shadow-[0_8px_24px_rgba(0,208,132,0.4)] md:text-base"
                  >
                    Ver juego
                  </Link>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <NavButton direction="prev" />
        <NavButton direction="next" />
      </Carousel>
    </section>
  );
}