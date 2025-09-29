import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { gameCollections, games, collections } from '@/db/schema';
import { eq, and, inArray } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    // TODO: Add admin authentication check - verify user is admin
    // const user = await getCurrentUser(request);
    // if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    // if (!user.isAdmin) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

    const collectionId = params.id;
    
    // Validate collection ID
    if (!collectionId || isNaN(parseInt(collectionId))) {
      return NextResponse.json({ 
        error: "Valid collection ID is required",
        code: "INVALID_COLLECTION_ID" 
      }, { status: 400 });
    }

    const requestBody = await request.json();
    const { gameIds } = requestBody;

    // Validate gameIds array
    if (!gameIds || !Array.isArray(gameIds) || gameIds.length === 0) {
      return NextResponse.json({ 
        error: "gameIds array is required and must not be empty",
        code: "MISSING_GAME_IDS" 
      }, { status: 400 });
    }

    // Validate all gameIds are integers
    const invalidGameIds = gameIds.filter(id => !Number.isInteger(id) || id <= 0);
    if (invalidGameIds.length > 0) {
      return NextResponse.json({ 
        error: "All game IDs must be positive integers",
        code: "INVALID_GAME_IDS" 
      }, { status: 400 });
    }

    // Check if collection exists
    const collection = await db.select()
      .from(collections)
      .where(eq(collections.id, parseInt(collectionId)))
      .limit(1);

    if (collection.length === 0) {
      return NextResponse.json({ 
        error: 'Collection not found',
        code: "COLLECTION_NOT_FOUND" 
      }, { status: 404 });
    }

    // Check if all games exist
    const existingGames = await db.select()
      .from(games)
      .where(inArray(games.id, gameIds));

    if (existingGames.length !== gameIds.length) {
      const existingGameIds = existingGames.map(game => game.id);
      const missingGameIds = gameIds.filter(id => !existingGameIds.includes(id));
      return NextResponse.json({ 
        error: `Games not found: ${missingGameIds.join(', ')}`,
        code: "GAMES_NOT_FOUND" 
      }, { status: 404 });
    }

    // Check for existing game-collection relationships
    const existingRelationships = await db.select()
      .from(gameCollections)
      .where(and(
        eq(gameCollections.collectionId, parseInt(collectionId)),
        inArray(gameCollections.gameId, gameIds)
      ));

    if (existingRelationships.length > 0) {
      const duplicateGameIds = existingRelationships.map(rel => rel.gameId);
      return NextResponse.json({ 
        error: `Games already in collection: ${duplicateGameIds.join(', ')}`,
        code: "DUPLICATE_RELATIONSHIPS" 
      }, { status: 409 });
    }

    // Create new game-collection relationships
    const createdAt = new Date().toISOString();
    const newRelationships = gameIds.map(gameId => ({
      gameId,
      collectionId: parseInt(collectionId),
      createdAt
    }));

    const created = await db.insert(gameCollections)
      .values(newRelationships)
      .returning();

    // Fetch detailed information for response
    const detailedRelationships = await db.select({
      id: gameCollections.id,
      gameId: gameCollections.gameId,
      collectionId: gameCollections.collectionId,
      createdAt: gameCollections.createdAt,
      game: {
        id: games.id,
        title: games.title,
        description: games.description,
        coverUrl: games.coverUrl,
        status: games.status
      },
      collection: {
        id: collections.id,
        name: collections.name,
        description: collections.description,
        thumbnailUrl: collections.thumbnailUrl
      }
    })
    .from(gameCollections)
    .innerJoin(games, eq(gameCollections.gameId, games.id))
    .innerJoin(collections, eq(gameCollections.collectionId, collections.id))
    .where(and(
      eq(gameCollections.collectionId, parseInt(collectionId)),
      inArray(gameCollections.gameId, gameIds)
    ));

    return NextResponse.json(detailedRelationships, { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}