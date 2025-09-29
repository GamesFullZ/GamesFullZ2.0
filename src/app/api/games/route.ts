import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { games } from '@/db/schema';
import { like, desc, count, or, and, eq } from 'drizzle-orm';

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse and validate query parameters
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const pageSize = Math.min(50, Math.max(1, parseInt(searchParams.get('pageSize') || '10')));
    const search = searchParams.get('q');
    const statusFilter = searchParams.get('status');
    const platformFilter = searchParams.get('platform');
    const sort = searchParams.get('sort') || 'latest'; // latest|popular|visited

    const limit = pageSize;
    const offset = (page - 1) * pageSize;

    // Build query conditions - all games visible to public
    let whereConditions = [];

    // Search in title
    if (search) {
      whereConditions.push(like(games.title, `%${search}%`));
    }

    // Filter by status
    if (statusFilter && ['nuevo', 'actualizado', 'normal'].includes(statusFilter)) {
      whereConditions.push(eq(games.status, statusFilter));
    }

    // Filter by platform
    if (platformFilter) {
      whereConditions.push(eq(games.platform, platformFilter));
    }

    // Build query with minimal card data for listing
    let query = db.select({
      id: games.id,
      title: games.title,
      slug: games.slug,
      coverUrl: games.coverUrl,
      status: games.status,
      downloads: games.downloads,
      views: games.views,
      platform: games.platform,
      sizeGB: games.sizeGB,
      rating: games.rating,
      createdAt: games.createdAt
    }).from(games);

    // Apply where conditions
    if (whereConditions.length > 0) {
      query = query.where(and(...whereConditions));
    }

    // Apply sorting
    if (sort === 'popular') {
      query = query.orderBy(desc(games.downloads), desc(games.views));
    } else if (sort === 'visited') {
      query = query.orderBy(desc(games.views), desc(games.downloads));
    } else { // latest (default)
      query = query.orderBy(desc(games.createdAt));
    }

    // Execute query with pagination
    const results = await query.limit(limit).offset(offset);

    // Add computed/formatted fields for card display
    const gamesWithFormattedFields = results.map(game => ({
      ...game,
      formattedDownloads: formatNumber(game.downloads),
      formattedViews: formatNumber(game.views),
      formattedSize: `${game.sizeGB} GB`
    }));

    // Get total count for pagination metadata
    let countQuery = db.select({ total: count() }).from(games);
    if (whereConditions.length > 0) {
      countQuery = countQuery.where(and(...whereConditions));
    }
    const [{ total }] = await countQuery;

    return NextResponse.json({
      data: {
        games: gamesWithFormattedFields,
        page,
        pageSize,
        total
      }
    });

  } catch (error) {
    console.error('GET games error:', error);
    
    return NextResponse.json({
      error: 'Internal server error: ' + error
    }, { status: 500 });
  }
}