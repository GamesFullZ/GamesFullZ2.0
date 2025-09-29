import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { user } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser(request);
    if (!currentUser) {
      return NextResponse.json({ 
        data: null,
        error: 'Authentication required' 
      }, { status: 401 });
    }

    const userProfile = await db.select()
      .from(user)
      .where(eq(user.id, currentUser.id))
      .limit(1);

    if (userProfile.length === 0) {
      return NextResponse.json({ 
        data: null,
        error: 'User profile not found' 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      data: userProfile[0],
      error: null 
    }, { status: 200 });

  } catch (error) {
    console.error('GET profile error:', error);
    return NextResponse.json({ 
      data: null,
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser(request);
    if (!currentUser) {
      return NextResponse.json({ 
        data: null,
        error: 'Authentication required' 
      }, { status: 401 });
    }

    const requestBody = await request.json();
    
    // Security check: reject if userId provided in body
    if ('userId' in requestBody || 'user_id' in requestBody || 'id' in requestBody) {
      return NextResponse.json({ 
        data: null,
        error: "User ID cannot be provided in request body",
      }, { status: 400 });
    }

    const { name, email, image } = requestBody;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json({ 
        data: null,
        error: "Name and email are required" 
      }, { status: 400 });
    }

    // Sanitize inputs
    const sanitizedName = name.trim();
    const sanitizedEmail = email.toLowerCase().trim();
    const sanitizedImage = image ? image.trim() : null;

    // Check if record exists and belongs to user
    const existingUser = await db.select()
      .from(user)
      .where(eq(user.id, currentUser.id))
      .limit(1);

    if (existingUser.length === 0) {
      return NextResponse.json({ 
        data: null,
        error: 'User profile not found' 
      }, { status: 404 });
    }

    // Update user profile
    const updatedUser = await db.update(user)
      .set({
        name: sanitizedName,
        email: sanitizedEmail,
        image: sanitizedImage,
        updatedAt: new Date()
      })
      .where(eq(user.id, currentUser.id))
      .returning();

    if (updatedUser.length === 0) {
      return NextResponse.json({ 
        data: null,
        error: 'Failed to update profile' 
      }, { status: 500 });
    }

    return NextResponse.json({ 
      data: updatedUser[0],
      error: null 
    }, { status: 200 });

  } catch (error) {
    console.error('PUT profile error:', error);
    return NextResponse.json({ 
      data: null,
      error: 'Internal server error: ' + error 
    }, { status: 500 });
  }
}