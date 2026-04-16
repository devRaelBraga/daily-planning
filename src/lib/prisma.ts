import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import path from 'path';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Gets the database path from DATABASE_URL or defaults to dev.db.
 * @returns The resolved database file path
 */
function getDatabasePath(): string {
  const databaseUrl = process.env.DATABASE_URL;

  if (databaseUrl) {
    // DATABASE_URL format: "file:/path/to/db" or "file:./path/to/db"
    const filePath = databaseUrl.replace(/^file:/, '');
    if (path.isAbsolute(filePath)) {
      return filePath;
    }
    return path.resolve(process.cwd(), filePath);
  }

  // Default for local development
  return path.resolve(process.cwd(), 'dev.db');
}

/**
 * Creates a Prisma client with SQLite adapter.
 * @returns Configured PrismaClient instance
 */
function createPrismaClient(): PrismaClient {
  const dbPath = getDatabasePath();
  const adapter = new PrismaBetterSqlite3({ url: dbPath });

  return new PrismaClient({ adapter });
}

/**
 * Prisma client singleton instance.
 * Prevents multiple instances during development hot reloading.
 */
export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}
