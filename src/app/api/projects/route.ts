import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ProjectCategoryValues, type ProjectCategory } from '@/lib/validations';

// ─── GET /api/projects ──────────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get('category');

    // Build the where clause
    const where: { isPublished: boolean; category?: ProjectCategory } = {
      isPublished: true,
    };

    // Add category filter if provided and valid
    if (
      category &&
      ProjectCategoryValues.includes(category as (typeof ProjectCategoryValues)[number])
    ) {
      where.category = category as ProjectCategory;
    }

    const projects = await prisma.project.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        title: true,
        category: true,
        clientName: true,
        summary: true,
        outcome: true,
        thumbnailUrl: true,
        createdAt: true,
      },
    });

    return NextResponse.json(projects, {
      status: 200,
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
      },
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// Force dynamic rendering since this route uses searchParams
export const dynamic = 'force-dynamic';
