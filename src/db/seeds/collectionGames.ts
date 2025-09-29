import { db } from '@/db';
import { collectionGames } from '@/db/schema';

async function main() {
    const sampleCollectionGames = [
        {
            collectionId: 1,
            gameId: 1,
        },
        {
            collectionId: 2,
            gameId: 2,
        },
        {
            collectionId: 2,
            gameId: 4,
        },
        {
            collectionId: 3,
            gameId: 3,
        }
    ];

    await db.insert(collectionGames).values(sampleCollectionGames);
    
    console.log('✅ Collection games seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});