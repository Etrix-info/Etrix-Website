import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { loginSchema } from '@/lib/validations';
import { verifyPassword, signToken } from '@/lib/auth';

// ─── POST /api/auth/login ───────────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    // 1. Parse and validate body
    const body = await request.json();
    const parseResult = loginSchema.safeParse(body);

    if (!parseResult.success) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 400 }
      );
    }

    const { email, password } = parseResult.data;

    // 2. Find admin user by email
    const adminUser = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!adminUser) {
      // Use same error message to prevent email enumeration
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 3. Verify password
    const isValidPassword = await verifyPassword(password, adminUser.passwordHash);

    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // 4. Sign JWT token
    const token = await signToken({
      userId: adminUser.id,
      email: adminUser.email,
    });

    // 5. Set httpOnly cookie and return success
    const isProduction = process.env.NODE_ENV === 'production';
    const sevenDaysInSeconds = 7 * 24 * 60 * 60;

    const response = NextResponse.json(
      {
        success: true,
        message: 'Login successful',
        user: { email: adminUser.email },
      },
      { status: 200 }
    );

    response.cookies.set('admin-token', token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: 'lax',
      path: '/',
      maxAge: sevenDaysInSeconds,
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { success: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}
