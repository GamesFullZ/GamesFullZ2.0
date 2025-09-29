import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { user, session } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    // Extract Bearer token from Authorization header
    const authHeader = request.headers.get('Authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({
        isAuthenticated: false,
        isAdmin: false
      }, { status: 200 });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    if (!token) {
      return NextResponse.json({
        isAuthenticated: false,
        isAdmin: false
      }, { status: 200 });
    }

    // Find user by joining user and session tables on session.token
    const result = await db
      .select({
        userId: user.id,
        isAdmin: user.isAdmin,
        expiresAt: session.expiresAt
      })
      .from(session)
      .innerJoin(user, eq(session.userId, user.id))
      .where(eq(session.token, token))
      .limit(1);

    if (result.length === 0) {
      return NextResponse.json({
        isAuthenticated: false,
        isAdmin: false
      }, { status: 200 });
    }

    const userSession = result[0];

    // Check if token is expired
    const now = new Date();
    if (userSession.expiresAt < now) {
      return NextResponse.json({
        isAuthenticated: false,
        isAdmin: false
      }, { status: 200 });
    }

    // Token is valid, return authentication status
    return NextResponse.json({
      isAuthenticated: true,
      isAdmin: userSession.isAdmin
    }, { status: 200 });

  } catch (error) {
    console.error('Admin auth check error:', error);
    // Don't expose internal errors for this endpoint
    return NextResponse.json({
      isAuthenticated: false,
      isAdmin: false
    }, { status: 200 });
  }
}