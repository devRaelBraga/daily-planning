'use server';

import { revalidatePath } from 'next/cache';
import { planningService } from '@/services';
import type { DailyPlanningWithRelations, ServiceResult } from '@/types';

/**
 * Server action to get today's planning.
 * @returns Today's planning if exists, null otherwise
 */
export async function getTodayPlanningAction(): Promise<DailyPlanningWithRelations | null> {
  return planningService.getTodayPlanning();
}

/**
 * Server action to get a planning by date.
 * @param dateString - ISO date string
 * @returns The planning if exists, null otherwise
 */
export async function getPlanningByDateAction(
  dateString: string
): Promise<DailyPlanningWithRelations | null> {
  const date = new Date(dateString);
  return planningService.getPlanningByDate(date);
}

/**
 * Server action to create a new planning.
 * @param dateString - ISO date string
 * @returns ServiceResult with the created planning or an error
 */
export async function createPlanningAction(
  dateString: string
): Promise<ServiceResult<DailyPlanningWithRelations>> {
  const date = new Date(dateString);
  const result = await planningService.createPlanning(date);

  if (result.success) {
    revalidatePath('/');
    revalidatePath(`/planning/${dateString}`);
  }

  return result;
}

/**
 * Server action to get recent plannings for sidebar.
 * @param limit - Maximum number of plannings to return
 * @returns Array of recent plannings
 */
export async function getRecentPlanningsAction(limit: number = 30) {
  return planningService.getRecentPlannings(limit);
}

/**
 * Server action to delete a planning.
 * @param id - The planning ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deletePlanningAction(id: string): Promise<ServiceResult<void>> {
  const result = await planningService.deletePlanning(id);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}
