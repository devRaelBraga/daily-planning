import { prisma } from '@/lib/prisma';
import type { TaskComment, CreateCommentInput } from '@/types';

/**
 * Finds all comments for a given task ID.
 * @param taskId - The task ID
 * @returns Array of comments ordered by creation date ascending
 */
export async function findByTaskId(taskId: string): Promise<TaskComment[]> {
  const comments = await prisma.taskComment.findMany({
    where: { taskId },
    orderBy: { createdAt: 'asc' },
  });

  return comments;
}

/**
 * Finds a comment by its ID.
 * @param id - The comment ID
 * @returns The comment if found, null otherwise
 */
export async function findById(id: string): Promise<TaskComment | null> {
  const comment = await prisma.taskComment.findUnique({
    where: { id },
  });

  return comment;
}

/**
 * Creates a new comment for a task.
 * @param data - The comment creation input
 * @returns The created comment
 */
export async function create(data: CreateCommentInput): Promise<TaskComment> {
  const comment = await prisma.taskComment.create({
    data: {
      taskId: data.taskId,
      content: data.content,
    },
  });

  return comment;
}

/**
 * Deletes a comment by ID.
 * @param id - The comment ID to delete
 * @returns The deleted comment
 */
export async function deleteById(id: string): Promise<TaskComment> {
  const comment = await prisma.taskComment.delete({
    where: { id },
  });

  return comment;
}
