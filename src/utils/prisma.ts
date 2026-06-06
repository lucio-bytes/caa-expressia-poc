import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Obtém a instância do PrismaClient de forma preguiçosa (lazy instantiation).
 * Evita instanciar o cliente se a DATABASE_URL não estiver configurada,
 * impedindo erros de validação do construtor do Prisma 7 durante o build do Next.js.
 */
export function getPrisma(): PrismaClient | null {
  if (!process.env.DATABASE_URL || process.env.DATABASE_URL.trim() === "") {
    return null;
  }

  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma;
  }

  try {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });

    const prismaInstance = new PrismaClient({
      adapter,
      log:
        process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });

    if (process.env.NODE_ENV !== "production") {
      globalForPrisma.prisma = prismaInstance;
    }

    return prismaInstance;
  } catch (error) {
    console.error("[Prisma] Falha ao instanciar Prisma Client:", error);
    return null;
  }
}

export default getPrisma;
