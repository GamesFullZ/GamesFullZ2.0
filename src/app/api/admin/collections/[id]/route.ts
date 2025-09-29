import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { collections } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function DELETE(request: NextRequest) {
  try {
    // TODO: Implement admin authentication check
    // For now, proceeding without auth checks as requested
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    // TODO: Add admin role check
    // if (!user.isAdmin) {
    //   return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    // }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: "Valid ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const collectionId = parseInt(id);

    // Check if collection exists before deletion
    const existingCollection = await db.select()
      .from(collections)
      .where(eq(collections.id, collectionId))
      .limit(1);

    if (existingCollection.length === 0) {
      return NextResponse.json({ 
        error: 'Collection not found' 
      }, { status: 404 });
    }

    // Delete the collection and return the deleted record
    const deleted = await db.delete(collections)
      .where(eq(collections.id, collectionId))
      .returning();

    if (deleted.length === 0) {
      return NextResponse.json({ 
        error: 'Failed to delete collection' 
      }, { status: 500 });
    }

    return NextResponse.json({
      message: 'Collection deleted successfully',
      collection: deleted[0]
    });

  } catch (error) {
    console.error('DELETE error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}