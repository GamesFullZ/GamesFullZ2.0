import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { collectionsNew, games, collectionGames, user, session } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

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

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; gameId: string } }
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

    const { id, gameId } = params;

    // Validate IDs
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({
        data: null,
        error: 'Valid collection ID is required'
      }, { status: 400 });
    }

    if (!gameId || isNaN(parseInt(gameId))) {
      return NextResponse.json({
        data: null,
        error: 'Valid game ID is required'
      }, { status: 400 });
    }

    const collectionId = parseInt(id);
    const gameIdInt = parseInt(gameId);

    // Check if collection exists
    const collection = await db.select()
      .from(collectionsNew)
      .where(eq(collectionsNew.id, collectionId))
      .limit(1);

    if (collection.length === 0) {
      return NextResponse.json({
        data: null,
        error: 'Collection not found'
      }, { status: 404 });
    }

    // Check if game exists
    const game = await db.select()
      .from(games)
      .where(eq(games.id, gameIdInt))
      .limit(1);

    if (game.length === 0) {
      return NextResponse.json({
        data: null,
        error: 'Game not found'
      }, { status: 404 });
    }

    // Check if association exists
    const association = await db.select()
      .from(collectionGames)
      .where(and(
        eq(collectionGames.collectionId, collectionId),
        eq(collectionGames.gameId, gameIdInt)
      ))
      .limit(1);

    if (association.length === 0) {
      return NextResponse.json({
        data: null,
        error: 'Game is not associated with this collection'
      }, { status: 404 });
    }

    // Remove association
    const deleted = await db.delete(collectionGames)
      .where(and(
        eq(collectionGames.collectionId, collectionId),
        eq(collectionGames.gameId, gameIdInt)
      ))
      .returning();

    return NextResponse.json({
      data: {
        message: 'Game successfully removed from collection',
        removedAssociation: {
          collectionId,
          gameId: gameIdInt,
          collectionName: collection[0].name,
          gameTitle: game[0].title,
          removedAt: new Date().toISOString()
        }
      },
      error: null
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE /api/collections/[id]/games/[gameId] error:', error);
    return NextResponse.json({
      data: null,
      error: 'Internal server error'
    }, { status: 500 });
  }
}