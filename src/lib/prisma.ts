import { PrismaClient } from '@prisma/client';

// Singleton PrismaClient with global caching for dev hot reload
// In development, Next.js hot-reloads modules which would create
// multiple PrismaClient instances. We cache on globalThis to prevent this.

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query'] : [],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
