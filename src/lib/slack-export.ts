import type { Task, Meeting, TaskStatus } from '@/types';

/**
 * Status to Slack emoji mapping (shown at end of line).
 * TODO status has no emoji.
 */
const STATUS_EMOJI_MAP: Record<TaskStatus, string> = {
  DONE: ':white_check_mark:',
  IN_PROGRESS: ':loading:',
  TODO: '',
  BLOCKED: ':x:',
};

interface SlackExportOptions {
  readonly tasks: readonly Task[];
  readonly meetings: readonly Meeting[];
}

/**
 * Generates a Slack-formatted export string for a daily planning.
 * Format matches the Brazilian Portuguese standard used at the company.
 * @param options - Tasks and meetings to export
 * @returns Formatted string ready for Slack
 */
export function generateSlackExport(options: SlackExportOptions): string {
  const { tasks, meetings } = options;
  const lines: string[] = [];

  lines.push('Planejamento:');
  lines.push('');

  for (const task of tasks) {
    const emoji = STATUS_EMOJI_MAP[task.status];
    const emojiSuffix = emoji ? ` ${emoji}` : '';
    lines.push(`- ${task.title}${emojiSuffix}`);
  }

  if (meetings.length > 0) {
    lines.push('');
    lines.push('Reuniões:');

    for (const meeting of meetings) {
      const doneEmoji = meeting.done ? ' :white_check_mark:' : '';
      lines.push(`- ${meeting.title}${doneEmoji}`);
    }
  }

  return lines.join('\n').trim();
}

/**
 * Groups tasks by their category.
 * @param tasks - Array of tasks to group
 * @returns Object with category keys and task arrays as values
 */
function groupByCategory(tasks: readonly Task[]): Record<string, Task[]> {
  const grouped: Record<string, Task[]> = {};

  for (const task of tasks) {
    const category = task.category || '';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(task);
  }

  return grouped;
}

/**
 * Formats minutes into a human-readable time string.
 * @param minutes - Total minutes
 * @returns Formatted string like "2h 30m" or empty string if 0
 */
function formatTimeSpent(minutes: number): string {
  if (minutes <= 0) {
    return '';
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours > 0 && remainingMinutes > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  return `${remainingMinutes}m`;
}
