import type { TaskWithComments } from './task.types';
import type { Meeting } from './meeting.types';

/**
 * DailyPlanning entity representing a day's planning record.
 */
export interface DailyPlanning {
  readonly id: string;
  readonly date: Date;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/**
 * DailyPlanning with related tasks and meetings.
 */
export interface DailyPlanningWithRelations extends DailyPlanning {
  readonly tasks: readonly TaskWithComments[];
  readonly meetings: readonly Meeting[];
}

/**
 * Input for creating a new daily planning.
 */
export interface CreatePlanningInput {
  readonly date: Date;
}
