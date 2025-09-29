import { db } from '@/db';
import { collections } from '@/db/schema';

async function main() {
    const sampleCollections = [
        {
            name: 'Resident Evil',
            description: 'Experience the ultimate horror survival franchise that redefined the zombie apocalypse genre. From the iconic Spencer Mansion to the streets of Raccoon City, face terrifying bioweapons and uncover dark corporate conspiracies in this legendary series.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/952060/header.jpg',
            views: 45000,
            createdAt: new Date('2023-09-15').toISOString(),
            updatedAt: new Date('2023-09-15').toISOString(),
        },
        {
            name: "Assassin's Creed",
            description: 'Journey through history as a member of the ancient Assassin Brotherhood in this epic historical action-adventure series. Experience pivotal moments in human history while mastering stealth, parkour, and combat across beautifully recreated historical settings.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg',
            views: 38000,
            createdAt: new Date('2023-10-02').toISOString(),
            updatedAt: new Date('2023-10-02').toISOString(),
        },
        {
            name: 'Batman',
            description: 'Become the Dark Knight in this collection of superhero games featuring Gotham City and its iconic vigilante. Experience gripping storylines, stealth gameplay, and epic confrontations with legendary villains like Joker, Penguin, and Scarecrow.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/208650/header.jpg',
            views: 29000,
            createdAt: new Date('2023-11-18').toISOString(),
            updatedAt: new Date('2023-11-18').toISOString(),
        },
        {
            name: 'Call of Duty',
            description: 'Dominate the battlefield in this legendary first-person shooter franchise that defines modern warfare gaming. From World War II campaigns to futuristic combat scenarios, experience intense multiplayer action and cinematic single-player missions.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1962663/header.jpg',
            views: 52000,
            createdAt: new Date('2023-09-28').toISOString(),
            updatedAt: new Date('2023-09-28').toISOString(),
        },
        {
            name: 'FIFA',
            description: 'Experience the beautiful game with the world\'s most authentic soccer simulation franchise. Featuring realistic player movements, stadium atmospheres, and comprehensive team management, FIFA delivers the ultimate football experience year after year.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1811260/header.jpg',
            views: 41000,
            createdAt: new Date('2023-10-12').toISOString(),
            updatedAt: new Date('2023-10-12').toISOString(),
        },
        {
            name: 'Grand Theft Auto',
            description: 'Explore vast open-world cities in this groundbreaking crime sandbox series that redefined gaming freedom. Experience compelling narratives of criminals and anti-heroes while enjoying unparalleled exploration and chaos in meticulously crafted urban environments.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',
            views: 58000,
            createdAt: new Date('2023-08-25').toISOString(),
            updatedAt: new Date('2023-08-25').toISOString(),
        },
        {
            name: 'The Legend of Zelda',
            description: 'Embark on legendary adventures in the kingdom of Hyrule with Link, the courageous hero destined to save Princess Zelda. This iconic fantasy adventure series combines puzzle-solving, exploration, and epic boss battles in breathtaking magical worlds.',
            thumbnailUrl: 'https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000025/7137262b5a64d921e193653f8aa0b722925abc5680380ca0e18a5cfd91697f58',
            views: 46000,
            createdAt: new Date('2023-11-05').toISOString(),
            updatedAt: new Date('2023-11-05').toISOString(),
        },
        {
            name: 'Super Mario',
            description: 'Join the world\'s most famous plumber on his timeless platforming adventures through the Mushroom Kingdom. This beloved franchise delivers pure joy with innovative level design, memorable characters, and gameplay mechanics that define the platformer genre.',
            thumbnailUrl: 'https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/ncom/software/switch/70010000000153/c42553b4fd0312c31e70ec7468c6c9bccd739f340152b49c69b038cc65529ffa',
            views: 49000,
            createdAt: new Date('2023-09-07').toISOString(),
            updatedAt: new Date('2023-09-07').toISOString(),
        },
        {
            name: 'Final Fantasy',
            description: 'Experience epic Japanese role-playing adventures that blend fantasy, science fiction, and unforgettable storytelling. Each installment offers unique worlds, complex characters, and strategic turn-based or action combat systems that have captivated gamers for decades.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1173770/header.jpg',
            views: 34000,
            createdAt: new Date('2023-10-20').toISOString(),
            updatedAt: new Date('2023-10-20').toISOString(),
        },
        {
            name: 'Mortal Kombat',
            description: 'Enter the brutal tournament realm and master devastating fighting techniques in this legendary combat franchise. Known for its visceral finishing moves, deep combat mechanics, and iconic characters, Mortal Kombat delivers the ultimate fighting experience.',
            thumbnailUrl: 'https://cdn.cloudflare.steamstatic.com/steam/apps/976310/header.jpg',
            views: 27000,
            createdAt: new Date('2023-12-01').toISOString(),
            updatedAt: new Date('2023-12-01').toISOString(),
        }
    ];

    await db.insert(collections).values(sampleCollections);
    
    console.log('✅ Collections seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});