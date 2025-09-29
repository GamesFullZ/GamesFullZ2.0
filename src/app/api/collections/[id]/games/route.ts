import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { collectionsNew, games, collectionGames, user, session } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { z } from 'zod';

// Helper function to validate bearer token and check admin status
async function validateAdminAuth(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.substring(7);
  
  try {
    // Find user by session token
    const userRecord = await db.select({
      id: user.id,
      isAdmin: user.isAdmin,
      email: user.email
    })
    .from(user)
    .innerJoin(session, eq(session.userId, user.id))
    .where(eq(session.token, token))
    .limit(1);

    if (userRecord.length === 0) {
      return null;
    }

    return userRecord[0];
  } catch (error) {
    console.error('Auth validation error:', error);
    return null;
  }
}

const createAssociationSchema = z.object({
  gameId: z.number().int().positive('Game ID must be a positive integer')
});

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Validate admin authentication
    const adminUser = await validateAdminAuth(request);
    
    if (!adminUser) {
      return NextResponse.json({
        data: null,
        error: 'Authentication required'
      }, { status: 401 });
    }

    if (!adminUser.isAdmin) {
      return NextResponse.json({
        data: null,
        error: 'Admin access required'
      }, { status: 403 });
    }

    // Validate collection ID parameter
    const collectionId = parseInt(params.id);
    if (!collectionId || isNaN(collectionId)) {
      return NextResponse.json(
        { 
          error: 'Valid collection ID is required',
          data: null,
          code: 'INVALID_COLLECTION_ID'
        },
        { status: 400 }
      );
    }

    // Parse and validate request body
    let requestBody;
    try {
      requestBody = await request.json();
    } catch (error) {
      return NextResponse.json(
        {
          error: 'Invalid JSON in request body',
          data: null,
          code: 'INVALID_JSON'
        },
        { status: 400 }
      );
    }

    // Validate payload with Zod
    const validation = createAssociationSchema.safeParse(requestBody);
    if (!validation.success) {
      return NextResponse.json(
        {
          error: 'Validation failed: ' + validation.error.errors.map(e => e.message).join(', '),
          data: null,
          code: 'VALIDATION_ERROR'
        },
        { status: 400 }
      );
    }

    const { gameId } = validation.data;

    // Check if collection exists
    const collection = await db.select()
      .from(collectionsNew)
      .where(eq(collectionsNew.id, collectionId))
      .limit(1);

    if (collection.length === 0) {
      return NextResponse.json(
        {
          error: 'Collection not found',
          data: null,
          code: 'COLLECTION_NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Check if game exists
    const game = await db.select()
      .from(games)
      .where(eq(games.id, gameId))
      .limit(1);

    if (game.length === 0) {
      return NextResponse.json(
        {
          error: 'Game not found',
          data: null,
          code: 'GAME_NOT_FOUND'
        },
        { status: 404 }
      );
    }

    // Check for existing association (duplicate check)
    const existingAssociation = await db.select()
      .from(collectionGames)
      .where(
        and(
          eq(collectionGames.collectionId, collectionId),
          eq(collectionGames.gameId, gameId)
        )
      )
      .limit(1);

    if (existingAssociation.length > 0) {
      return NextResponse.json(
        {
          error: 'Game is already associated with this collection',
          data: null,
          code: 'DUPLICATE_ASSOCIATION'
        },
        { status: 409 }
      );
    }

    // Create the association
    const newAssociation = await db.insert(collectionGames)
      .values({
        collectionId,
        gameId
      })
      .returning();

    // Return success response with association data
    return NextResponse.json(
      {
        data: {
          id: newAssociation[0].id,
          collectionId: newAssociation[0].collectionId,
          gameId: newAssociation[0].gameId,
          collection: {
            id: collection[0].id,
            name: collection[0].name,
            description: collection[0].description
          },
          game: {
            id: game[0].id,
            title: game[0].title,
            status: game[0].status
          }
        },
        error: null
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('POST /api/collections/[id]/games error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error: ' + error,
        data: null,
        code: 'INTERNAL_ERROR'
      },
      { status: 500 }
    );
  }
}