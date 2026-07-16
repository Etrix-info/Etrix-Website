import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { leadSchema } from '@/lib/validations';
import { rateLimit, getClientIp } from '@/lib/rate-limit';

// ─── Constants ──────────────────────────────────────────────────────────────

const RATE_LIMIT = 5; // max requests
const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour in milliseconds

// ─── Helpers ────────────────────────────────────────────────────────────────

/**
 * Strip HTML tags from a string to prevent XSS.
 */
function sanitize(input: string): string {
  return input.replace(/<[^>]*>/g, '').trim();
}

/**
 * Sanitize all string fields in an object.
 */
function sanitizeInputs<T extends Record<string, unknown>>(data: T): T {
  const sanitized = { ...data };
  for (const key in sanitized) {
    if (typeof sanitized[key] === 'string') {
      (sanitized as Record<string, unknown>)[key] = sanitize(sanitized[key] as string);
    }
  }
  return sanitized;
}

// ─── POST /api/leads ────────────────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    // 1. Rate limiting
    const ip = getClientIp(request);
    const rateLimitResult = rateLimit(ip, RATE_LIMIT, RATE_WINDOW_MS);

    if (!rateLimitResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Too many requests. Please try again later.',
        },
        {
          status: 429,
          headers: {
            'X-RateLimit-Limit': RATE_LIMIT.toString(),
            'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
            'Retry-After': '3600',
          },
        }
      );
    }

    // 2. Parse and validate body
    const body = await request.json();
    const parseResult = leadSchema.safeParse(body);

    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: errors,
        },
        { status: 400 }
      );
    }

    // 3. Sanitize all string inputs
    const sanitizedData = sanitizeInputs(parseResult.data);

    // 4. Create lead in database
    await prisma.lead.create({
      data: {
        name: sanitizedData.name,
        email: sanitizedData.email,
        phone: sanitizedData.phone || null,
        serviceType: sanitizedData.serviceType,
        message: sanitizedData.message,
        status: 'NEW',
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Thank you! Your inquiry has been submitted successfully. We will get back to you soon.',
      },
      {
        status: 201,
        headers: {
          'X-RateLimit-Limit': RATE_LIMIT.toString(),
          'X-RateLimit-Remaining': rateLimitResult.remaining.toString(),
        },
      }
    );
  } catch (error) {
    console.error('Error creating lead:', error);

    // Handle JSON parse errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { success: false, error: 'Invalid request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
