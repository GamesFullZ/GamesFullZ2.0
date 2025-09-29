import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { collectionsNew, collectionGames, user, session } from '@/db/schema';
import { eq } from 'drizzle-orm';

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

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        data: null,
        error: 'Valid collection ID is required' 
      }, { status: 400 });
    }

    const collectionId = parseInt(id);

    // Get collection by ID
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

    return NextResponse.json({ 
      data: collection[0],
      error: null 
    }, { status: 200 });

  } catch (error) {
    console.error('GET /api/collections/[id] error:', error);
    return NextResponse.json({ 
      data: null,
      error: 'Internal server error' 
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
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

    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        data: null,
        error: 'Valid collection ID is required' 
      }, { status: 400 });
    }

    const collectionId = parseInt(id);

    // Check if collection exists
    const existingCollection = await db.select()
      .from(collectionsNew)
      .where(eq(collectionsNew.id, collectionId))
      .limit(1);

    if (existingCollection.length === 0) {
      return NextResponse.json({ 
        data: null,
        error: 'Collection not found' 
      }, { status: 404 });
    }

    // Remove associated collection_games entries first (cascade delete)
    await db.delete(collectionGames)
      .where(eq(collectionGames.collectionId, collectionId));

    // Delete the collection
    const deletedCollection = await db.delete(collectionsNew)
      .where(eq(collectionsNew.id, collectionId))
      .returning();

    if (deletedCollection.length === 0) {
      return NextResponse.json({ 
        data: null,
        error: 'Failed to delete collection' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      data: {
        message: 'Collection deleted successfully',
        collection: deletedCollection[0]
      },
      error: null 
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE /api/collections/[id] error:', error);
    return NextResponse.json({ 
      data: null,
      error: 'Internal server error' 
    }, { status: 500 });
  }
}