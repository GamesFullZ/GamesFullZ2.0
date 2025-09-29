import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { collectionsNew, user, session } from '@/db/schema';
import { eq, like, desc, count } from 'drizzle-orm';
import { z } from 'zod';

// Validation schemas
const createCollectionSchema = z.object({
  name: z.string().min(1, 'Name is required').trim(),
  description: z.string().min(1, 'Description is required').trim(),
  cover_url: z.string().url('Cover URL must be a valid URL').trim(),
});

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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    // Single collection by ID
    if (id) {
      if (!id || isNaN(parseInt(id))) {
        return NextResponse.json({ 
          data: null,
          error: "Valid ID is required"
        }, { status: 400 });
      }

      const collection = await db.select()
        .from(collectionsNew)
        .where(eq(collectionsNew.id, parseInt(id)))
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
      });
    }

    // Parse and validate query parameters for list
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = Math.min(parseInt(searchParams.get('pageSize') || '10'), 50);
    const search = searchParams.get('q');

    const limit = pageSize;
    const offset = (page - 1) * limit;

    let query = db.select().from(collectionsNew);

    // Add search filter if provided
    if (search) {
      query = query.where(like(collectionsNew.name, `%${search}%`));
    }

    // Execute query with pagination and ordering
    const results = await query
      .orderBy(desc(collectionsNew.createdAt))
      .limit(limit)
      .offset(offset);

    // Get total count for pagination metadata
    const [{ total }] = await db.select({ total: count() }).from(collectionsNew);
    const totalPages = Math.ceil(total / limit);

    return NextResponse.json({
      data: {
        collections: results,
        pagination: {
          page,
          pageSize: limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      },
      error: null
    });

  } catch (error) {
    console.error('GET collections error:', error);
    
    return NextResponse.json({
      data: null,
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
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

    // Parse and validate request body
    const requestBody = await request.json();
    
    const validatedData = createCollectionSchema.parse(requestBody);

    // Check for duplicate name
    const existingCollection = await db.select()
      .from(collectionsNew)
      .where(eq(collectionsNew.name, validatedData.name))
      .limit(1);

    if (existingCollection.length > 0) {
      return NextResponse.json({
        data: null,
        error: 'A collection with this name already exists'
      }, { status: 409 });
    }

    // Create new collection with auto-generated timestamps
    const newCollection = await db.insert(collectionsNew)
      .values({
        name: validatedData.name,
        description: validatedData.description,
        coverUrl: validatedData.cover_url,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      .returning();

    return NextResponse.json({
      data: newCollection[0],
      error: null
    }, { status: 201 });

  } catch (error) {
    console.error('POST collections error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json({
        data: null,
        error: error.errors[0].message
      }, { status: 400 });
    }

    // Handle unique constraint violation
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return NextResponse.json({
        data: null,
        error: 'A collection with this name already exists'
      }, { status: 409 });
    }

    return NextResponse.json({
      data: null,
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}