import { db } from '@/db';
import { games } from '@/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const galleryUrls = [
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg",
        "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg"
    ];

    const gameData = {
        title: "Hollow Knight: Silksong",
        description: "Embárcate con Hornet en una aventura de acción y plataformas en un vasto reino nuevo. Hollow Knight: Silksong es la secuela del aclamado Metroidvania que te llevará a través de un mundo interconectado lleno de secretos, enemigos letales y habilidades únicas. Explora el reino de Pharloom, domina nuevas técnicas de combate y descubre los misterios que se ocultan en las profundidades de este hermoso y peligroso mundo.",
        coverUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg",
        bannerUrl: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/d3ae8c32-db17-4740-9b9e-777f8ca39f0a-gamesfull-app/assets/images/hollow-knight-silksong-1757012805751-2.jpg",
        status: "normal",
        platform: "PC",
        genres: ["Metroidvania", "Acción", "Aventura"],
        developer: "Team Cherry",
        publisher: "Team Cherry",
        releaseDate: 1719792000000,
        sizeGB: 7.0,
        version: "1.0",
        languages: "Español, Inglés",
        os: "Windows 10 64-bit",
        processor: "Intel Core i5-6400 / AMD FX-8320",
        memory: "8 GB RAM",
        graphics: "NVIDIA GTX 960 / AMD Radeon R9 280",
        storage: "10 GB de espacio disponible",
        createdAt: currentTimestamp,
        updatedAt: currentTimestamp,
        downloads: 152340,
        views: 748520,
        rating: 4.7,
        tags: ["indie", "metroidvania", "platformer", "adventure"],
        gallery: galleryUrls,
        downloadLinks: [
            {"tipo": "directo", "nombre": "Servidor 1", "url": "https://example.com/direct/silksong"},
            {"tipo": "acortador", "nombre": "Mirror 1", "url": "https://short.example/silksong"}
        ]
    };

    const results = [];
    const slugs = ["hollow-knight-silksong-es", "hollow-knight-silksong"];

    for (const slug of slugs) {
        const existingGame = await db.select().from(games).where(eq(games.slug, slug)).limit(1);
        
        if (existingGame.length > 0) {
            const updatedGame = await db.update(games)
                .set({
                    ...gameData,
                    slug: slug,
                    updatedAt: currentTimestamp
                })
                .where(eq(games.slug, slug))
                .returning();
            
            results.push({
                action: 'updated',
                id: updatedGame[0].id,
                slug: updatedGame[0].slug
            });
            console.log(`✅ Updated game with slug: ${slug}, ID: ${updatedGame[0].id}`);
        } else {
            const newGame = await db.insert(games)
                .values({
                    ...gameData,
                    slug: slug
                })
                .returning();
            
            results.push({
                action: 'created',
                id: newGame[0].id,
                slug: newGame[0].slug
            });
            console.log(`✅ Created game with slug: ${slug}, ID: ${newGame[0].id}`);
        }
    }

    console.log('✅ Hollow Knight: Silksong seeder completed successfully');
    console.log('Final results:', results);
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});