import type { Task, Meeting, TaskStatus } from '@/types';

/**
 * Status to Slack emoji mapping.
 */
const STATUS_EMOJI_MAP: Record<TaskStatus, string> = {
  DONE: ':white_check_mark:',
  IN_PROGRESS: ':loading:',
  TODO: ':hourglass:',
  BLOCKED: ':x:',
};

interface SlackExportOptions {
  readonly tasks: readonly Task[];
  readonly meetings: readonly Meeting[];
}

/**
 * Generates a Slack-formatted export string for a daily planning.
 * Groups tasks by category and separates blocked tasks.
 * @param options - Tasks and meetings to export
 * @returns Formatted string ready for Slack
 */
export function generateSlackExport(options: SlackExportOptions): string {
  const { tasks, meetings } = options;
  const lines: string[] = [];

  const blockedTasks = tasks.filter((t) => t.status === 'BLOCKED');
  const nonBlockedTasks = tasks.filter((t) => t.status !== 'BLOCKED');

  const tasksByCategory = groupByCategory(nonBlockedTasks);

  for (const [category, categoryTasks] of Object.entries(tasksByCategory)) {
    const categoryHeader = category || 'General';
    lines.push(`*${categoryHeader}:*`);

    for (const task of categoryTasks) {
      const emoji = STATUS_EMOJI_MAP[task.status];
      const timeStr = formatTimeSpent(task.totalTimeSpentMinutes);
      const timeSuffix = timeStr ? ` (${timeStr})` : '';
      lines.push(`${emoji} ${task.title}${timeSuffix}`);
    }

    lines.push('');
  }

  if (blockedTasks.length > 0) {
    lines.push('*On Hold:*');
    for (const task of blockedTasks) {
      const emoji = STATUS_EMOJI_MAP.BLOCKED;
      lines.push(`${emoji} ${task.title}`);
    }
    lines.push('');
  }

  if (meetings.length > 0) {
    lines.push('*Meetings:*');
    for (const meeting of meetings) {
      const doneEmoji = meeting.done ? ':white_check_mark:' : ':calendar:';
      const timeStr = meeting.time ? ` @ ${meeting.time}` : '';
      lines.push(`${doneEmoji} ${meeting.title}${timeStr}`);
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
