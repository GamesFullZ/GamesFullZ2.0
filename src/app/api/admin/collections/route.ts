import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { collections } from '@/db/schema';
import { eq, like, and, desc } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  // TODO: Add authentication check and admin role verification
  // const user = await getCurrentUser(request);
  // if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  // if (!user.isAdmin) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');
    const search = searchParams.get('search');

    let query = db.select().from(collections);

    if (search) {
      query = query.where(like(collections.name, `%${search}%`));
    }

    const results = await query
      .orderBy(desc(collections.createdAt))
      .limit(limit)
      .offset(offset);

    return NextResponse.json(results);
  } catch (error) {
    console.error('GET error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  // TODO: Add authentication check and admin role verification
  // const user = await getCurrentUser(request);
  // if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  // if (!user.isAdmin) return NextResponse.json({ error: 'Admin access required' }, { status: 403 });

  try {
    const requestBody = await request.json();
    const { name, description, thumbnailUrl } = requestBody;

    // Validate required fields
    if (!name) {
      return NextResponse.json({ 
        error: "Name is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    if (!thumbnailUrl) {
      return NextResponse.json({ 
        error: "Thumbnail URL is required",
        code: "MISSING_REQUIRED_FIELD" 
      }, { status: 400 });
    }

    // Validate URL format
    try {
      new URL(thumbnailUrl);
    } catch {
      return NextResponse.json({ 
        error: "Invalid URL format for thumbnailUrl",
        code: "INVALID_URL_FORMAT" 
      }, { status: 400 });
    }

    // Check for existing collection with same name
    const existingCollection = await db.select()
      .from(collections)
      .where(eq(collections.name, name.trim()))
      .limit(1);

    if (existingCollection.length > 0) {
      return NextResponse.json({ 
        error: "Collection with this name already exists",
        code: "DUPLICATE_NAME" 
      }, { status: 400 });
    }

    const currentTime = new Date().toISOString();

    const newCollection = await db.insert(collections)
      .values({
        name: name.trim(),
        description: description ? description.trim() : null,
        thumbnailUrl: thumbnailUrl.trim(),
        views: 0,
        createdAt: currentTime,
        updatedAt: currentTime
      })
      .returning();

    return NextResponse.json(newCollection[0], { status: 201 });
  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}