import { planningRepository } from '@/repositories';
import type { DailyPlanning, DailyPlanningWithRelations, ServiceResult } from '@/types';
import { startOfDay } from 'date-fns';

/**
 * Gets the planning for today's date.
 * @returns Today's planning if exists, null otherwise
 */
export async function getTodayPlanning(): Promise<DailyPlanningWithRelations | null> {
  const today = startOfDay(new Date());
  const planning = await planningRepository.findByDate(today);
  return planning;
}

/**
 * Gets a planning by its specific date.
 * @param date - The date to search for
 * @returns The planning if exists, null otherwise
 */
export async function getPlanningByDate(date: Date): Promise<DailyPlanningWithRelations | null> {
  const planning = await planningRepository.findByDate(date);
  return planning;
}

/**
 * Gets a planning by its ID.
 * @param id - The planning ID
 * @returns The planning if exists, null otherwise
 */
export async function getPlanningById(id: string): Promise<DailyPlanningWithRelations | null> {
  const planning = await planningRepository.findById(id);
  return planning;
}

/**
 * Creates a new planning for the given date.
 * @param date - The date to create planning for
 * @returns ServiceResult containing the created planning or an error
 */
export async function createPlanning(
  date: Date
): Promise<ServiceResult<DailyPlanningWithRelations>> {
  const existingPlanning = await planningRepository.findByDate(date);

  if (existingPlanning) {
    return {
      success: false,
      error: 'A planning already exists for this date',
    };
  }

  const planning = await planningRepository.create(date);

  return {
    success: true,
    data: planning,
  };
}

/**
 * Gets recent plannings for sidebar navigation.
 * @param limit - Maximum number of plannings to return
 * @returns Array of recent plannings ordered by date descending
 */
export async function getRecentPlannings(limit: number = 30): Promise<DailyPlanning[]> {
  const plannings = await planningRepository.findAll({ limit });
  return plannings;
}

/**
 * Deletes a planning by ID.
 * @param id - The planning ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deletePlanning(id: string): Promise<ServiceResult<void>> {
  const planning = await planningRepository.findById(id);

  if (!planning) {
    return {
      success: false,
      error: 'Planning not found',
    };
  }

  await planningRepository.deleteById(id);

  return {
    success: true,
  };
}
