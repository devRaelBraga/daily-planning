import { taskRepository, planningRepository } from '@/repositories';
import type {
  Task,
  TaskWithComments,
  CreateTaskInput,
  UpdateTaskInput,
  TaskStatus,
  ServiceResult,
} from '@/types';
import { startOfDay, subDays, isWeekend, getDay } from 'date-fns';

/**
 * Creates a new task.
 * @param data - The task creation input
 * @returns ServiceResult containing the created task or an error
 */
export async function createTask(data: CreateTaskInput): Promise<ServiceResult<Task>> {
  const planning = await planningRepository.findById(data.dailyPlanningId);

  if (!planning) {
    return {
      success: false,
      error: 'Planning not found',
    };
  }

  if (!data.title.trim()) {
    return {
      success: false,
      error: 'Task title is required',
    };
  }

  const task = await taskRepository.create(data);

  return {
    success: true,
    data: task,
  };
}

/**
 * Updates an existing task.
 * @param taskId - The task ID to update
 * @param data - The update input
 * @returns ServiceResult containing the updated task or an error
 */
export async function updateTask(
  taskId: string,
  data: UpdateTaskInput
): Promise<ServiceResult<Task>> {
  const existingTask = await taskRepository.findById(taskId);

  if (!existingTask) {
    return {
      success: false,
      error: 'Task not found',
    };
  }

  if (data.title !== undefined && !data.title.trim()) {
    return {
      success: false,
      error: 'Task title cannot be empty',
    };
  }

  const task = await taskRepository.update(taskId, data);

  return {
    success: true,
    data: task,
  };
}

/**
 * Adds time to a task's total time spent.
 * @param taskId - The task ID
 * @param minutes - Minutes to add
 * @returns ServiceResult containing the updated task or an error
 */
export async function addTimeToTask(
  taskId: string,
  minutes: number
): Promise<ServiceResult<Task>> {
  if (minutes <= 0) {
    return {
      success: false,
      error: 'Minutes must be positive',
    };
  }

  const existingTask = await taskRepository.findById(taskId);

  if (!existingTask) {
    return {
      success: false,
      error: 'Task not found',
    };
  }

  const newTotalMinutes = existingTask.totalTimeSpentMinutes + minutes;
  const task = await taskRepository.update(taskId, {
    totalTimeSpentMinutes: newTotalMinutes,
  });

  return {
    success: true,
    data: task,
  };
}

/**
 * Gets a task by ID with its comments.
 * @param taskId - The task ID
 * @returns The task with comments if found, null otherwise
 */
export async function getTaskById(taskId: string): Promise<TaskWithComments | null> {
  const task = await taskRepository.findById(taskId);
  return task;
}

/**
 * Deletes a task.
 * @param taskId - The task ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deleteTask(taskId: string): Promise<ServiceResult<void>> {
  const existingTask = await taskRepository.findById(taskId);

  if (!existingTask) {
    return {
      success: false,
      error: 'Task not found',
    };
  }

  await taskRepository.deleteById(taskId);

  return {
    success: true,
  };
}

/**
 * Gets tasks eligible for rollover (TODO, IN_PROGRESS, BLOCKED) from the previous workday.
 * @param currentDate - The current date
 * @returns Array of tasks that can be rolled over
 */
export async function getRolloverTasks(currentDate: Date): Promise<Task[]> {
  const previousWorkday = getPreviousWorkday(startOfDay(currentDate));
  const planning = await planningRepository.findByDate(previousWorkday);

  if (!planning) {
    return [];
  }

  const rolloverStatuses: TaskStatus[] = ['TODO', 'IN_PROGRESS', 'BLOCKED'];
  const tasks = await taskRepository.findByStatuses(planning.id, rolloverStatuses);

  return tasks;
}

/**
 * Rolls over selected tasks to a new planning.
 * Creates copies of the tasks with reset time tracking.
 * @param targetPlanningId - The planning ID to roll tasks into
 * @param taskIds - Array of task IDs to roll over
 * @returns ServiceResult containing created tasks or an error
 */
export async function rolloverTasks(
  targetPlanningId: string,
  taskIds: string[]
): Promise<ServiceResult<Task[]>> {
  const targetPlanning = await planningRepository.findById(targetPlanningId);

  if (!targetPlanning) {
    return {
      success: false,
      error: 'Target planning not found',
    };
  }

  const createdTasks: Task[] = [];

  for (const taskId of taskIds) {
    const sourceTask = await taskRepository.findById(taskId);

    if (!sourceTask) {
      continue;
    }

    const newTask = await taskRepository.create({
      dailyPlanningId: targetPlanningId,
      title: sourceTask.title,
      description: sourceTask.description ?? undefined,
      category: sourceTask.category ?? undefined,
      status: sourceTask.status,
    });

    createdTasks.push(newTask);
  }

  return {
    success: true,
    data: createdTasks,
  };
}

/**
 * Gets the previous workday (skipping weekends).
 * @param date - The reference date
 * @returns The previous workday
 */
function getPreviousWorkday(date: Date): Date {
  let previousDay = subDays(date, 1);

  while (isWeekend(previousDay)) {
    previousDay = subDays(previousDay, 1);
  }

  return previousDay;
}
