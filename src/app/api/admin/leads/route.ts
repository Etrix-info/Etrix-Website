import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getAdminFromRequest } from '@/lib/auth';
import { ServiceTypeValues, LeadStatusValues, type ServiceType, type LeadStatus } from '@/lib/validations';

// ─── GET /api/admin/leads ───────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  try {
    // 1. Verify admin authentication
    const admin = await getAdminFromRequest();

    if (!admin) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // 2. Parse query parameters for filtering
    const { searchParams } = request.nextUrl;
    const status = searchParams.get('status');
    const serviceType = searchParams.get('serviceType');

    // Build the where clause
    const where: { status?: LeadStatus; serviceType?: ServiceType } = {};

    if (
      status &&
      LeadStatusValues.includes(status as (typeof LeadStatusValues)[number])
    ) {
      where.status = status as LeadStatus;
    }

    if (
      serviceType &&
      ServiceTypeValues.includes(serviceType as (typeof ServiceTypeValues)[number])
    ) {
      where.serviceType = serviceType as ServiceType;
    }

    // 3. Query leads
    const leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(leads, { status: 200 });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}
