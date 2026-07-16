import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminFromRequest } from '@/lib/auth';
import { projectSchema, projectUpdateSchema } from '@/lib/validations';

// ─── GET /api/admin/projects ────────────────────────────────────────────────

export async function GET() {
  try {
    // Verify admin authentication
    const admin = await getAdminFromRequest();

    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Return ALL projects (including unpublished) for admin
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(projects, { status: 200 });
  } catch (error) {
    console.error('Error fetching admin projects:', error);
    return NextResponse.json(
      { error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

// ─── POST /api/admin/projects ───────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    // Verify admin authentication
    const admin = await getAdminFromRequest();

    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse and validate body
    const body = await request.json();
    const parseResult = projectSchema.safeParse(body);

    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // Create project
    const project = await prisma.project.create({
      data: {
        title: data.title,
        category: data.category,
        clientName: data.clientName,
        summary: data.summary,
        outcome: data.outcome || null,
        thumbnailUrl: data.thumbnailUrl || null,
        isPublished: data.isPublished,
      },
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create project' },
      { status: 500 }
    );
  }
}

// ─── PATCH /api/admin/projects ──────────────────────────────────────────────

export async function PATCH(request: Request) {
  try {
    // Verify admin authentication
    const admin = await getAdminFromRequest();

    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse and validate body
    const body = await request.json();
    const parseResult = projectUpdateSchema.safeParse(body);

    if (!parseResult.success) {
      const errors = parseResult.error.flatten().fieldErrors;
      return NextResponse.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      );
    }

    const { id, ...updateData } = parseResult.data;

    // Check if project exists
    const existing = await prisma.project.findUnique({ where: { id } });

    if (!existing) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      );
    }

    // Build update payload — only include defined fields
    const updatePayload: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(updateData)) {
      if (value !== undefined) {
        updatePayload[key] = value === '' ? null : value;
      }
    }

    // Update project
    const project = await prisma.project.update({
      where: { id },
      data: updatePayload,
    });

    return NextResponse.json(project, { status: 200 });
  } catch (error) {
    console.error('Error updating project:', error);

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid request body' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    );
  }
}
