/**
 * Task status enum matching Prisma schema.
 */
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'BLOCKED' | 'DONE';

/**
 * Task entity.
 */
export interface Task {
  readonly id: string;
  readonly dailyPlanningId: string;
  readonly title: string;
  readonly description: string | null;
  readonly category: string | null;
  readonly status: TaskStatus;
  readonly totalTimeSpentMinutes: number;
  readonly order: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;
}

/**
 * Task with comments relation.
 */
export interface TaskWithComments extends Task {
  readonly comments: readonly TaskComment[];
}

/**
 * TaskComment entity.
 */
export interface TaskComment {
  readonly id: string;
  readonly taskId: string;
  readonly content: string;
  readonly createdAt: Date;
}

/**
 * Input for creating a new task.
 */
export interface CreateTaskInput {
  readonly dailyPlanningId: string;
  readonly title: string;
  readonly description?: string;
  readonly category?: string;
  readonly status?: TaskStatus;
  readonly order?: number;
}

/**
 * Input for updating a task.
 */
export interface UpdateTaskInput {
  readonly title?: string;
  readonly description?: string | null;
  readonly category?: string | null;
  readonly status?: TaskStatus;
  readonly totalTimeSpentMinutes?: number;
  readonly order?: number;
}

/**
 * Input for creating a task comment.
 */
export interface CreateCommentInput {
  readonly taskId: string;
  readonly content: string;
}
