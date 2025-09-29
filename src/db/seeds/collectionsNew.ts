import { db } from '@/db';
import { collectionsNew } from '@/db/schema';

async function main() {
    const sampleCollections = [
        {
            name: 'Metroidvania',
            description: 'Explore interconnected worlds with exploration-based progression, backtracking, and ability gating in these atmospheric adventure games inspired by Metroid and Castlevania.',
            coverUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop&crop=center',
            createdAt: new Date('2024-11-15').toISOString(),
            updatedAt: new Date('2024-11-15').toISOString(),
        },
        {
            name: 'Survival Horror',
            description: 'Experience psychological terror and atmospheric dread in games that emphasize resource management, puzzle-solving, and surviving against overwhelming odds.',
            coverUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=600&fit=crop&crop=center',
            createdAt: new Date('2024-12-01').toISOString(),
            updatedAt: new Date('2024-12-01').toISOString(),
        },
        {
            name: 'Espacio y 4X',
            description: 'Command vast galactic civilizations in these space-themed strategy games featuring exploration, expansion, exploitation, and extermination across the cosmos.',
            coverUrl: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=800&h=600&fit=crop&crop=center',
            createdAt: new Date('2024-12-10').toISOString(),
            updatedAt: new Date('2024-12-10').toISOString(),
        }
    ];

    await db.insert(collectionsNew).values(sampleCollections);
    
    console.log('✅ Collections seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});