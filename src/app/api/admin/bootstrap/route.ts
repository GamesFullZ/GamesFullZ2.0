import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { user, session } from '@/db/schema';
import { eq, count } from 'drizzle-orm';

export async function POST(request: NextRequest) {
  try {
    // Extract Bearer token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({
        error: 'Bearer token required',
        data: null
      }, { status: 401 });
    }

    const token = authHeader.substring(7);

    // Find authenticated user by joining user and session tables
    const authenticatedUser = await db
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        emailVerified: user.emailVerified,
        image: user.image,
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      })
      .from(session)
      .innerJoin(user, eq(session.userId, user.id))
      .where(eq(session.token, token))
      .limit(1);

    if (authenticatedUser.length === 0) {
      return NextResponse.json({
        error: 'Invalid authentication token',
        data: null
      }, { status: 401 });
    }

    const currentUser = authenticatedUser[0];

    // Count existing admins
    const adminCount = await db
      .select({ count: count() })
      .from(user)
      .where(eq(user.isAdmin, true));

    if (adminCount[0].count > 0) {
      return NextResponse.json({
        error: 'Admin already exists',
        data: null
      }, { status: 403 });
    }

    // Promote current user to admin
    const updatedUser = await db
      .update(user)
      .set({
        isAdmin: true,
        updatedAt: new Date()
      })
      .where(eq(user.id, currentUser.id))
      .returning({
        id: user.id,
        name: user.name,
        email: user.email,
        emailVerified: user.emailVerified,
        image: user.image,
        isAdmin: user.isAdmin,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      });

    if (updatedUser.length === 0) {
      return NextResponse.json({
        error: 'Failed to update user',
        data: null
      }, { status: 500 });
    }

    return NextResponse.json({
      data: updatedUser[0],
      error: null
    }, { status: 200 });

  } catch (error) {
    console.error('POST /api/admin/bootstrap error:', error);
    return NextResponse.json({
      error: 'Internal server error',
      data: null
    }, { status: 500 });
  }
}