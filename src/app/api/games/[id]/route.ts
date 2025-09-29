import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { games } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';

function safeJSONParse(jsonString: any, defaultValue: any = []): any {
  if (!jsonString) return defaultValue;
  if (typeof jsonString === 'object') return jsonString;
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    console.warn('Failed to parse JSON:', jsonString);
    return defaultValue;
  }
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

function formatFileSize(sizeGb: number): string {
  if (sizeGb >= 1) {
    return `${sizeGb} GB`;
  } else {
    return `${(sizeGb * 1024).toFixed(0)} MB`;
  }
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Determine if ID is numeric (ID) or string (slug)
    const isNumeric = !isNaN(parseInt(id)) && parseInt(id) > 0;
    
    let game;
    
    if (isNumeric) {
      // Fetch by ID
      game = await db.select()
        .from(games)
        .where(eq(games.id, parseInt(id)))
        .limit(1);
    } else {
      // Fetch by slug
      game = await db.select()
        .from(games)
        .where(eq(games.slug, id))
        .limit(1);
    }

    // Check if game exists
    if (game.length === 0) {
      return NextResponse.json({ 
        data: null,
        error: 'NOT_FOUND'
      }, { status: 404 });
    }

    const gameData = game[0];

    // Increment views count atomically and update timestamp
    await db.update(games)
      .set({
        views: sql`${games.views} + 1`,
        updatedAt: Date.now()
      })
      .where(eq(games.id, gameData.id));

    // Fetch the updated game record
    const updatedGame = await db.select()
      .from(games)
      .where(eq(games.id, gameData.id))
      .limit(1);

    const gameRecord = updatedGame[0];

    // Parse JSON fields and add computed fields for detailed view
    const fullGameData = {
      ...gameRecord,
      // Parse JSON fields
      genres: safeJSONParse(gameRecord.genres, []),
      tags: safeJSONParse(gameRecord.tags, []),
      gallery: safeJSONParse(gameRecord.gallery, []),
      
      // Add computed/formatted fields for UI
      formattedDownloads: formatNumber(gameRecord.downloads),
      formattedViews: formatNumber(gameRecord.views),
      formattedSize: formatFileSize(gameRecord.sizeGB),
      formattedReleaseDate: formatDate(gameRecord.releaseDate),
      releaseYear: new Date(gameRecord.releaseDate).getFullYear(),
      
      // SEO and meta fields
      metaTitle: `${gameRecord.title} - Descargar Gratis`,
      metaDescription: gameRecord.description.substring(0, 160),
      canonicalUrl: `/juegos/${gameRecord.slug}`,
      
      // Additional computed fields
      isNewRelease: (Date.now() - gameRecord.releaseDate) < (30 * 24 * 60 * 60 * 1000), // 30 days
      popularityScore: Math.round((gameRecord.downloads * 0.7 + gameRecord.views * 0.3) / 1000)
    };

    return NextResponse.json({ 
      data: fullGameData,
      error: null 
    }, { status: 200 });

  } catch (error) {
    console.error('GET /api/games/[id] error:', error);
    return NextResponse.json({ 
      data: null,
      error: 'Internal server error' 
    }, { status: 500 });
  }
}