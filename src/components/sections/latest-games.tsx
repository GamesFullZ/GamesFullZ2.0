import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

interface Game {
  title: string;
  status: 'nuevo' | 'actualizado';
  imageUrl: string;
  href: string;
}

const gamesData: Game[] = [
  {
    title: 'PacMan World 2 RePac',
    status: 'nuevo',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/pacman-world-2-repac-1759011422374-193x288-4.jpg?',
    href: '/juegos/pacman-world-2-repac'
  },
  {
    title: 'Hades II',
    status: 'nuevo',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hades-ii-1758827848134-193x288-5.jpg?',
    href: '/juegos/hades-ii'
  },
  {
    title: 'Silent Hill f Deluxe Edition',
    status: 'nuevo',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/silent-hill-f-deluxe-edition-1758647244596-193x288-6.jpg?',
    href: '/juegos/silent-hill-f-deluxe-edition'
  },
  {
    title: 'Stellaris Galaxy Edition',
    status: 'actualizado',
    imageUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/stellaris-galaxy-edition-1935-poster-193x288-7.jpg?',
    href: '/juegos/stellaris-galaxy-edition-elamigos'
  },
  {
    title: 'Dying Light The Beast Deluxe Edition',
    status: 'actualizado',
    imageUrl: '', // Will render a placeholder
    href: '/juegos/dying-light-the-beast-deluxe-edition'
  },
  {
    title: 'Trails in the Sky 1st Chapter',
    status: 'nuevo',
    imageUrl: '', // Will render a placeholder
    href: '/juegos/trails-in-the-sky-1st-chapter'
  }
];

const GameCard = ({ game }: { game: Game }) => {
  const badgeClass = game.status === 'nuevo' ? 'bg-green-500' : 'bg-yellow-500';

  return (
    <div className="flex-none py-3 px-1 snap-start basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6">
      <Link
        href={game.href}
        className="block relative group w-36 h-56 md:w-48 md:h-72 rounded-2xl border-2 border-transparent shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_24px_rgba(0,208,132,0.4)] hover:border-primary active:border-green-100 active:shadow-green-100 transition-all duration-300 overflow-hidden"
      >
        {game.imageUrl ? (
          <Image
            src={game.imageUrl}
            alt={game.title}
            width={193}
            height={288}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-card animate-pulse" />
        )}

        <div className="absolute top-4 -right-9 flex z-10 rotate-45 pointer-events-none">
          <span
            className={`flex justify-center items-center capitalize w-32 h-5 lg:h-6 shadow-md shadow-black text-white text-xs lg:text-sm ${badgeClass}`}
          >
            {game.status}
          </span>
        </div>
        
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-background/80 to-transparent opacity-80" />
        
        <p className="absolute bottom-0 left-0 w-full z-10 font-bold text-white text-xs lg:text-sm line-clamp-3 px-4 mb-4">
          {game.title}
        </p>
      </Link>
    </div>
  );
};


const LatestGames = () => {
  return (
    <section className="max-w-6xl mx-auto w-full my-10 p-6 lg:p-10">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-white text-base md:text-2xl font-semibold tracking-tight">Últimos juegos</h1>
        <Link href="/juegos" className="text-base md:text-2xl text-white hover:text-primary transition-colors duration-300">
          Ver mas
        </Link>
      </div>
      <div className="relative min-h-[14rem] md:min-h-[18rem]">
        <div className="w-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar">
          {gamesData.map((game, index) => (
            <GameCard key={index} game={game} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestGames;