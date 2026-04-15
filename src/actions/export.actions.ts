'use server';

import { exportService } from '@/services';
import type { ServiceResult } from '@/types';

/**
 * Server action to generate Slack export for a planning.
 * @param planningId - The planning ID to export
 * @returns ServiceResult with the formatted Slack string or an error
 */
export async function generateSlackExportAction(
  planningId: string
): Promise<ServiceResult<string>> {
  return exportService.generateSlackExportForPlanning(planningId);
}
