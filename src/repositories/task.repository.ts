import { prisma } from '@/lib/prisma';
import type { Task, TaskWithComments, CreateTaskInput, UpdateTaskInput, TaskStatus } from '@/types';

/**
 * Finds all tasks for a given planning ID.
 * @param planningId - The daily planning ID
 * @returns Array of tasks with comments, ordered by order field
 */
export async function findByPlanningId(planningId: string): Promise<TaskWithComments[]> {
  const tasks = await prisma.task.findMany({
    where: { dailyPlanningId: planningId },
    orderBy: { order: 'asc' },
    include: { comments: { orderBy: { createdAt: 'asc' } } },
  });

  return tasks;
}

/**
 * Finds a task by its ID.
 * @param id - The task ID
 * @returns The task with comments if found, null otherwise
 */
export async function findById(id: string): Promise<TaskWithComments | null> {
  const task = await prisma.task.findUnique({
    where: { id },
    include: { comments: { orderBy: { createdAt: 'asc' } } },
  });

  return task;
}

/**
 * Creates a new task.
 * @param data - The task creation input
 * @returns The created task
 */
export async function create(data: CreateTaskInput): Promise<Task> {
  const maxOrder = await getMaxOrder(data.dailyPlanningId);

  const task = await prisma.task.create({
    data: {
      dailyPlanningId: data.dailyPlanningId,
      title: data.title,
      description: data.description,
      category: data.category,
      status: data.status ?? 'TODO',
      order: data.order ?? maxOrder + 1,
    },
  });

  return task;
}

/**
 * Updates an existing task.
 * @param id - The task ID to update
 * @param data - The update input
 * @returns The updated task
 */
export async function update(id: string, data: UpdateTaskInput): Promise<Task> {
  const task = await prisma.task.update({
    where: { id },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.category !== undefined && { category: data.category }),
      ...(data.status !== undefined && { status: data.status }),
      ...(data.totalTimeSpentMinutes !== undefined && {
        totalTimeSpentMinutes: data.totalTimeSpentMinutes,
      }),
      ...(data.order !== undefined && { order: data.order }),
    },
  });

  return task;
}

/**
 * Deletes a task by ID.
 * @param id - The task ID to delete
 * @returns The deleted task
 */
export async function deleteById(id: string): Promise<Task> {
  const task = await prisma.task.delete({
    where: { id },
  });

  return task;
}

/**
 * Finds all tasks with specific statuses for a planning.
 * Used for rollover functionality.
 * @param planningId - The daily planning ID
 * @param statuses - Array of statuses to filter by
 * @returns Array of tasks matching the statuses
 */
export async function findByStatuses(
  planningId: string,
  statuses: TaskStatus[]
): Promise<Task[]> {
  const tasks = await prisma.task.findMany({
    where: {
      dailyPlanningId: planningId,
      status: { in: statuses },
    },
    orderBy: { order: 'asc' },
  });

  return tasks;
}

/**
 * Gets the maximum order value for tasks in a planning.
 * @param planningId - The daily planning ID
 * @returns The maximum order value, or -1 if no tasks exist
 */
async function getMaxOrder(planningId: string): Promise<number> {
  const result = await prisma.task.aggregate({
    where: { dailyPlanningId: planningId },
    _max: { order: true },
  });

  return result._max.order ?? -1;
}
