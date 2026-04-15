import { prisma } from '@/lib/prisma';
import type { DailyPlanning, DailyPlanningWithRelations } from '@/types';

/**
 * Finds a daily planning by its exact date.
 * @param date - The date to search for (time portion is normalized to midnight UTC)
 * @returns The daily planning if found, null otherwise
 */
export async function findByDate(date: Date): Promise<DailyPlanningWithRelations | null> {
  const normalizedDate = normalizeDate(date);

  const planning = await prisma.dailyPlanning.findUnique({
    where: { date: normalizedDate },
    include: {
      tasks: {
        orderBy: { order: 'asc' },
        include: { comments: { orderBy: { createdAt: 'asc' } } },
      },
      meetings: { orderBy: { order: 'asc' } },
    },
  });

  return planning;
}

/**
 * Finds a daily planning by its ID.
 * @param id - The planning ID
 * @returns The daily planning if found, null otherwise
 */
export async function findById(id: string): Promise<DailyPlanningWithRelations | null> {
  const planning = await prisma.dailyPlanning.findUnique({
    where: { id },
    include: {
      tasks: {
        orderBy: { order: 'asc' },
        include: { comments: { orderBy: { createdAt: 'asc' } } },
      },
      meetings: { orderBy: { order: 'asc' } },
    },
  });

  return planning;
}

/**
 * Finds all daily plannings with optional pagination.
 * @param options - Pagination options (limit, cursor)
 * @returns Array of daily plannings ordered by date descending
 */
export async function findAll(options: {
  limit?: number;
  cursor?: string;
}): Promise<DailyPlanning[]> {
  const { limit = 30, cursor } = options;

  const plannings = await prisma.dailyPlanning.findMany({
    take: limit,
    skip: cursor ? 1 : 0,
    cursor: cursor ? { id: cursor } : undefined,
    orderBy: { date: 'desc' },
  });

  return plannings;
}

/**
 * Creates a new daily planning for the given date.
 * @param date - The date for the planning
 * @returns The created daily planning
 * @throws Error if planning already exists for that date
 */
export async function create(date: Date): Promise<DailyPlanningWithRelations> {
  const normalizedDate = normalizeDate(date);

  const planning = await prisma.dailyPlanning.create({
    data: { date: normalizedDate },
    include: {
      tasks: {
        orderBy: { order: 'asc' },
        include: { comments: { orderBy: { createdAt: 'asc' } } },
      },
      meetings: { orderBy: { order: 'asc' } },
    },
  });

  return planning;
}

/**
 * Deletes a daily planning by ID.
 * @param id - The planning ID to delete
 * @returns The deleted planning
 */
export async function deleteById(id: string): Promise<DailyPlanning> {
  const planning = await prisma.dailyPlanning.delete({
    where: { id },
  });

  return planning;
}

/**
 * Normalizes a date to midnight UTC for consistent storage.
 * @param date - The date to normalize
 * @returns Date set to midnight UTC
 */
function normalizeDate(date: Date): Date {
  const normalized = new Date(date);
  normalized.setUTCHours(0, 0, 0, 0);
  return normalized;
}
