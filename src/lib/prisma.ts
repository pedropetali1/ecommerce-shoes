import { PrismaClient } from '@prisma/client'

const globalForPrisma = global as unknown as { prisma: PrismaClient }

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ['query'], // Útil para ver as queries SQL no terminal em dev
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma