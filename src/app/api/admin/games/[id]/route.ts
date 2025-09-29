import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { games } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { z } from 'zod';

// Validation schemas
const updateGameSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title too long').trim().optional(),
  slug: z.string().optional(),
  description: z.string().min(1, 'Description is required').trim().optional(),
  coverUrl: z.string().url('Cover URL must be valid URL').trim().optional(),
  bannerUrl: z.string().url('Banner URL must be valid URL').trim().optional(),
  status: z.enum(['nuevo', 'actualizado', 'normal']).optional(),
  platform: z.string().min(1, 'Platform is required').trim().optional(),
  genres: z.union([z.array(z.string()), z.string()]).optional().transform((val) => {
    if (val === undefined) return undefined;
    if (typeof val === 'string') {
      return val.split(',').map(g => g.trim()).filter(Boolean);
    }
    return val;
  }),
  developer: z.string().min(1, 'Developer is required').trim().optional(),
  publisher: z.string().min(1, 'Publisher is required').trim().optional(),
  releaseDate: z.number().int().positive('Release date must be valid unix timestamp').optional(),
  sizeGB: z.number().positive('Size must be positive').optional(),
  version: z.string().min(1, 'Version is required').trim().optional(),
  languages: z.string().min(1, 'Languages is required').trim().optional(),
  os: z.string().min(1, 'OS is required').trim().optional(),
  processor: z.string().min(1, 'Processor is required').trim().optional(),
  memory: z.string().min(1, 'Memory is required').trim().optional(),
  graphics: z.string().min(1, 'Graphics is required').trim().optional(),
  storage: z.string().min(1, 'Storage is required').trim().optional(),
  tags: z.union([z.array(z.string()), z.string()]).optional().transform((val) => {
    if (val === undefined) return undefined;
    if (typeof val === 'string') {
      return val.split(',').map(t => t.trim()).filter(Boolean);
    }
    return val;
  }),
  gallery: z.array(z.string().url('Gallery URLs must be valid')).optional(),
});

// Helper functions
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 100);
}

async function ensureUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
  let slug = baseSlug;
  let counter = 0;
  
  while (true) {
    let conditions = [eq(games.slug, slug)];
    
    if (excludeId) {
      conditions.push(eq(games.id, excludeId));
    }
    
    const existing = await db.select({ id: games.id })
      .from(games)
      .where(excludeId ? and(eq(games.slug, slug), eq(games.id, excludeId)) : eq(games.slug, slug))
      .limit(1);
    
    if (existing.length === 0) {
      return slug;
    }
    
    counter++;
    slug = `${baseSlug}-${counter}`;
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      return NextResponse.json({ 
        error: 'Valid game ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const gameId = parseInt(id);

    // Get game by ID
    const game = await db.select()
      .from(games)
      .where(eq(games.id, gameId))
      .limit(1);

    if (game.length === 0) {
      return NextResponse.json({ 
        error: 'Game not found',
        code: 'GAME_NOT_FOUND' 
      }, { status: 404 });
    }

    return NextResponse.json(game[0], { status: 200 });

  } catch (error) {
    console.error('GET admin game error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      return NextResponse.json({ 
        error: 'Valid game ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const gameId = parseInt(id);

    // Check if game exists
    const existingGame = await db.select()
      .from(games)
      .where(eq(games.id, gameId))
      .limit(1);

    if (existingGame.length === 0) {
      return NextResponse.json({ 
        error: 'Game not found',
        code: 'GAME_NOT_FOUND' 
      }, { status: 404 });
    }

    const body = await request.json();

    // Validate request body
    const validation = updateGameSchema.safeParse(body);
    
    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.errors.forEach(err => {
        const field = err.path.join('.');
        fieldErrors[field] = err.message;
      });
      
      return NextResponse.json({
        error: 'Validation failed',
        code: 'VALIDATION_ERROR',
        details: fieldErrors
      }, { status: 400 });
    }

    const validatedData = validation.data;
    const updateData: any = {};

    // Handle slug generation and uniqueness
    if (validatedData.title && !validatedData.slug) {
      const newSlug = generateSlug(validatedData.title);
      updateData.slug = await ensureUniqueSlug(newSlug, gameId);
    } else if (validatedData.slug) {
      updateData.slug = await ensureUniqueSlug(validatedData.slug, gameId);
    }

    // Check for duplicate title (if title is being updated)
    if (validatedData.title) {
      const existingTitle = await db.select()
        .from(games)
        .where(and(eq(games.title, validatedData.title), eq(games.id, gameId)))
        .limit(1);

      if (existingTitle.length === 0) {
        // Check if another game has this title
        const duplicateTitle = await db.select()
          .from(games)
          .where(eq(games.title, validatedData.title))
          .limit(1);
        
        if (duplicateTitle.length > 0) {
          return NextResponse.json({ 
            error: 'A game with this title already exists',
            code: 'DUPLICATE_TITLE' 
          }, { status: 409 });
        }
      }
      updateData.title = validatedData.title;
    }

    // Process other fields
    Object.keys(validatedData).forEach(key => {
      if (key === 'title' || key === 'slug') return; // Already handled
      
      const value = (validatedData as any)[key];
      
      if (Array.isArray(value)) {
        updateData[key] = JSON.stringify(value);
      } else {
        updateData[key] = value;
      }
    });

    // Always update timestamp
    updateData.updatedAt = Date.now();

    // Update the game
    const updatedGame = await db.update(games)
      .set(updateData)
      .where(eq(games.id, gameId))
      .returning();

    return NextResponse.json(updatedGame[0], { status: 200 });

  } catch (error) {
    console.error('PUT admin game error:', error);

    // Handle unique constraint violation
    if (error instanceof Error && error.message.includes('UNIQUE constraint failed')) {
      return NextResponse.json({ 
        error: 'A game with this title or slug already exists',
        code: 'DUPLICATE_ENTRY' 
      }, { status: 409 });
    }

    return NextResponse.json({ 
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json({ 
        error: 'Valid ID is required',
        code: 'INVALID_ID' 
      }, { status: 400 });
    }

    const gameId = parseInt(id);

    // Check if game exists
    const existingGame = await db.select()
      .from(games)
      .where(eq(games.id, gameId))
      .limit(1);

    if (existingGame.length === 0) {
      return NextResponse.json({ 
        error: 'Game not found',
        code: 'GAME_NOT_FOUND' 
      }, { status: 404 });
    }

    // Delete the game record
    const deletedGame = await db.delete(games)
      .where(eq(games.id, gameId))
      .returning();

    return NextResponse.json({
      message: 'Game deleted successfully',
      game: deletedGame[0]
    }, { status: 200 });

  } catch (error) {
    console.error('DELETE admin game error:', error);
    return NextResponse.json({ 
      error: 'Internal server error',
      code: 'INTERNAL_ERROR'
    }, { status: 500 });
  }
}