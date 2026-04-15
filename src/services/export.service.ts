import { planningRepository } from '@/repositories';
import { generateSlackExport } from '@/lib/slack-export';
import type { ServiceResult } from '@/types';

/**
 * Generates a Slack export for a daily planning.
 * @param planningId - The planning ID to export
 * @returns ServiceResult containing the formatted Slack string or an error
 */
export async function generateSlackExportForPlanning(
  planningId: string
): Promise<ServiceResult<string>> {
  const planning = await planningRepository.findById(planningId);

  if (!planning) {
    return {
      success: false,
      error: 'Planning not found',
    };
  }

  const exportString = generateSlackExport({
    tasks: planning.tasks,
    meetings: planning.meetings,
  });

  return {
    success: true,
    data: exportString,
  };
}
