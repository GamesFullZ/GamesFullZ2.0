import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { reviews, games, user } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');
    const limit = Math.min(parseInt(searchParams.get('limit') || '10'), 100);
    const offset = parseInt(searchParams.get('offset') || '0');

    if (!gameId || isNaN(parseInt(gameId))) {
      return NextResponse.json({
        error: "Valid gameId is required",
        code: "INVALID_GAME_ID"
      }, { status: 400 });
    }

    // Check if game exists
    const gameExists = await db.select()
      .from(games)
      .where(eq(games.id, parseInt(gameId)))
      .limit(1);

    if (gameExists.length === 0) {
      return NextResponse.json({
        error: "Game not found",
        code: "GAME_NOT_FOUND"
      }, { status: 404 });
    }

    // Get reviews with user and game information
    const reviewsWithDetails = await db.select({
      id: reviews.id,
      gameId: reviews.gameId,
      userId: reviews.userId,
      rating: reviews.rating,
      comment: reviews.comment,
      createdAt: reviews.createdAt,
      user: {
        id: user.id,
        name: user.name,
        image: user.image
      },
      game: {
        id: games.id,
        title: games.title
      }
    })
    .from(reviews)
    .innerJoin(user, eq(reviews.userId, user.id))
    .innerJoin(games, eq(reviews.gameId, games.id))
    .where(eq(reviews.gameId, parseInt(gameId)))
    .orderBy(desc(reviews.createdAt))
    .limit(limit)
    .offset(offset);

    return NextResponse.json(reviewsWithDetails);
  } catch (error) {
    console.error('GET reviews error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    // TODO: Implement proper authentication
    // For now, simulating user ID for testing
    // const user = await getCurrentUser(request);
    // if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    
    // Temporary simulation for testing
    const simulatedUserId = "test-user-id";

    const requestBody = await request.json();
    const { gameId, rating, comment } = requestBody;

    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody) {
      return NextResponse.json({
        error: "User ID cannot be provided in request body",
        code: "USER_ID_NOT_ALLOWED"
      }, { status: 400 });
    }

    // Validate required fields
    if (!gameId) {
      return NextResponse.json({
        error: "gameId is required",
        code: "MISSING_GAME_ID"
      }, { status: 400 });
    }

    if (!rating) {
      return NextResponse.json({
        error: "rating is required",
        code: "MISSING_RATING"
      }, { status: 400 });
    }

    // Validate gameId is valid integer
    if (isNaN(parseInt(gameId))) {
      return NextResponse.json({
        error: "Valid gameId is required",
        code: "INVALID_GAME_ID"
      }, { status: 400 });
    }

    // Validate rating is between 1-5
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({
        error: "Rating must be an integer between 1 and 5",
        code: "INVALID_RATING"
      }, { status: 400 });
    }

    // Check if game exists
    const gameExists = await db.select()
      .from(games)
      .where(eq(games.id, parseInt(gameId)))
      .limit(1);

    if (gameExists.length === 0) {
      return NextResponse.json({
        error: "Game not found",
        code: "GAME_NOT_FOUND"
      }, { status: 404 });
    }

    // Check for duplicate review (same user + game)
    const existingReview = await db.select()
      .from(reviews)
      .where(and(
        eq(reviews.gameId, parseInt(gameId)),
        eq(reviews.userId, simulatedUserId)
      ))
      .limit(1);

    if (existingReview.length > 0) {
      return NextResponse.json({
        error: "You have already reviewed this game",
        code: "DUPLICATE_REVIEW"
      }, { status: 400 });
    }

    // Create new review
    const newReview = await db.insert(reviews)
      .values({
        gameId: parseInt(gameId),
        userId: simulatedUserId,
        rating,
        comment: comment || null,
        createdAt: new Date().toISOString()
      })
      .returning();

    // Get the created review with user and game details
    const reviewWithDetails = await db.select({
      id: reviews.id,
      gameId: reviews.gameId,
      userId: reviews.userId,
      rating: reviews.rating,
      comment: reviews.comment,
      createdAt: reviews.createdAt,
      user: {
        id: user.id,
        name: user.name,
        image: user.image
      },
      game: {
        id: games.id,
        title: games.title
      }
    })
    .from(reviews)
    .innerJoin(user, eq(reviews.userId, user.id))
    .innerJoin(games, eq(reviews.gameId, games.id))
    .where(eq(reviews.id, newReview[0].id))
    .limit(1);

    return NextResponse.json(reviewWithDetails[0], { status: 201 });
  } catch (error) {
    console.error('POST reviews error:', error);
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}