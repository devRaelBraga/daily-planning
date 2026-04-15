'use server';

import { revalidatePath } from 'next/cache';
import { taskService } from '@/services';
import type { Task, TaskStatus, ServiceResult } from '@/types';

/**
 * Server action to create a new task.
 * @param planningId - The planning ID
 * @param title - Task title
 * @param options - Optional task properties
 * @returns ServiceResult with the created task or an error
 */
export async function createTaskAction(
  planningId: string,
  title: string,
  options?: {
    description?: string;
    category?: string;
    status?: TaskStatus;
  }
): Promise<ServiceResult<Task>> {
  const result = await taskService.createTask({
    dailyPlanningId: planningId,
    title,
    ...options,
  });

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to update a task.
 * @param taskId - The task ID to update
 * @param data - Update data
 * @returns ServiceResult with the updated task or an error
 */
export async function updateTaskAction(
  taskId: string,
  data: {
    title?: string;
    description?: string | null;
    category?: string | null;
    status?: TaskStatus;
    totalTimeSpentMinutes?: number;
  }
): Promise<ServiceResult<Task>> {
  const result = await taskService.updateTask(taskId, data);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to add time to a task.
 * @param taskId - The task ID
 * @param minutes - Minutes to add
 * @returns ServiceResult with the updated task or an error
 */
export async function addTimeToTaskAction(
  taskId: string,
  minutes: number
): Promise<ServiceResult<Task>> {
  const result = await taskService.addTimeToTask(taskId, minutes);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to delete a task.
 * @param taskId - The task ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deleteTaskAction(taskId: string): Promise<ServiceResult<void>> {
  const result = await taskService.deleteTask(taskId);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to get tasks eligible for rollover.
 * @param currentDateString - Current date as ISO string
 * @returns Array of tasks that can be rolled over
 */
export async function getRolloverTasksAction(currentDateString: string): Promise<Task[]> {
  const currentDate = new Date(currentDateString);
  return taskService.getRolloverTasks(currentDate);
}

/**
 * Server action to rollover tasks to a new planning.
 * @param targetPlanningId - The planning ID to roll tasks into
 * @param taskIds - Array of task IDs to roll over
 * @returns ServiceResult with created tasks or an error
 */
export async function rolloverTasksAction(
  targetPlanningId: string,
  taskIds: string[]
): Promise<ServiceResult<Task[]>> {
  const result = await taskService.rolloverTasks(targetPlanningId, taskIds);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}
