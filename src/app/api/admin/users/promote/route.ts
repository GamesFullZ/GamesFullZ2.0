import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { user, session } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const promoteUserSchema = z.object({
  email: z.string().email('Invalid email format').trim().toLowerCase(),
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
    const body = await request.json();
    
    if (!body.email) {
      return NextResponse.json({ 
        error: 'Email is required',
        data: null 
      }, { status: 400 });
    }

    const parseResult = promoteUserSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json({ 
        error: 'Validation failed: ' + parseResult.error.errors.map(e => e.message).join(', '),
        data: null 
      }, { status: 400 });
    }

    const { email } = parseResult.data;

    // Find user by email
    const targetUser = await db.select()
      .from(user)
      .where(eq(user.email, email))
      .limit(1);

    if (targetUser.length === 0) {
      return NextResponse.json({ 
        error: 'User not found with the provided email',
        data: null 
      }, { status: 404 });
    }

    // Check if user is already admin
    if (targetUser[0].isAdmin) {
      return NextResponse.json({ 
        error: 'User is already an admin',
        data: null 
      }, { status: 400 });
    }

    // Promote user to admin
    const updatedUser = await db.update(user)
      .set({
        isAdmin: true,
        updatedAt: new Date()
      })
      .where(eq(user.id, targetUser[0].id))
      .returning();

    if (updatedUser.length === 0) {
      return NextResponse.json({ 
        error: 'Failed to update user',
        data: null 
      }, { status: 500 });
    }

    // Return success response with updated user data (excluding sensitive fields)
    const { password, ...safeUserData } = updatedUser[0];
    
    return NextResponse.json({ 
      data: {
        message: 'User successfully promoted to admin',
        user: safeUserData
      },
      error: null 
    }, { status: 200 });

  } catch (error) {
    console.error('POST /api/admin/users/promote error:', error);
    return NextResponse.json({ 
      error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
      data: null 
    }, { status: 500 });
  }
}