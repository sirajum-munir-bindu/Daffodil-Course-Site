import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
}

const cachedPrisma = globalForPrisma.prisma;

// Avoid reusing a stale dev HMR client that predates newly added models
const hasLatestModels =
  cachedPrisma !== undefined &&
  typeof (cachedPrisma as unknown as Record<string, unknown>).courseEnrollment ===
    "object" &&
  typeof (cachedPrisma as unknown as Record<string, unknown>).courseCareerFramework ===
    "object";

export const prisma = hasLatestModels ? cachedPrisma : createPrismaClient();

if (!hasLatestModels && cachedPrisma) {
  void cachedPrisma.$disconnect().catch(() => {});
}

globalForPrisma.prisma = prisma;
