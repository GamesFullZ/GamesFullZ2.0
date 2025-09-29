import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { games } from '@/db/schema';
import { eq, sql } from 'drizzle-orm';

interface TrackingRequestBody {
  type: 'view' | 'download';
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      return NextResponse.json({ 
        error: "Valid positive integer ID is required",
        code: "INVALID_ID" 
      }, { status: 400 });
    }

    const gameId = parseInt(id);

    // Parse and validate request body
    let body: TrackingRequestBody;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ 
        error: "Invalid JSON in request body",
        code: "INVALID_JSON" 
      }, { status: 400 });
    }

    // Validate type field exists
    if (!body.type) {
      return NextResponse.json({ 
        error: "Type field is required",
        code: "MISSING_TYPE" 
      }, { status: 400 });
    }

    // Validate type field value
    if (body.type !== 'view' && body.type !== 'download') {
      return NextResponse.json({ 
        error: "Type must be 'view' or 'download'",
        code: "INVALID_TYPE" 
      }, { status: 400 });
    }

    // Check if game exists
    const existingGame = await db.select({
      id: games.id,
      views: games.views,
      downloads: games.downloads
    })
    .from(games)
    .where(eq(games.id, gameId))
    .limit(1);

    if (existingGame.length === 0) {
      return NextResponse.json({ 
        error: "Game not found",
        code: "GAME_NOT_FOUND" 
      }, { status: 404 });
    }

    // Determine which counter to increment
    const updateData = body.type === 'view' 
      ? {
          views: sql`${games.views} + 1`,
          updatedAt: Date.now()
        }
      : {
          downloads: sql`${games.downloads} + 1`,
          updatedAt: Date.now()
        };

    // Atomically increment counter and update timestamp
    const updated = await db.update(games)
      .set(updateData)
      .where(eq(games.id, gameId))
      .returning({
        views: games.views,
        downloads: games.downloads
      });

    if (updated.length === 0) {
      return NextResponse.json({ 
        error: "Failed to update game tracking",
        code: "UPDATE_FAILED" 
      }, { status: 500 });
    }

    const updatedGame = updated[0];

    return NextResponse.json({
      success: true,
      views: updatedGame.views,
      downloads: updatedGame.downloads
    }, { status: 200 });

  } catch (error) {
    console.error('POST /api/games/[id]/track error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + error,
      code: "INTERNAL_ERROR" 
    }, { status: 500 });
  }
}