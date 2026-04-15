import { commentRepository, taskRepository } from '@/repositories';
import type { TaskComment, ServiceResult } from '@/types';

/**
 * Adds a comment to a task.
 * @param taskId - The task ID to add comment to
 * @param content - The comment content
 * @returns ServiceResult containing the created comment or an error
 */
export async function addComment(
  taskId: string,
  content: string
): Promise<ServiceResult<TaskComment>> {
  if (!content.trim()) {
    return {
      success: false,
      error: 'Comment content is required',
    };
  }

  const task = await taskRepository.findById(taskId);

  if (!task) {
    return {
      success: false,
      error: 'Task not found',
    };
  }

  const comment = await commentRepository.create({
    taskId,
    content: content.trim(),
  });

  return {
    success: true,
    data: comment,
  };
}

/**
 * Gets all comments for a task.
 * @param taskId - The task ID
 * @returns Array of comments ordered by creation date
 */
export async function getTaskComments(taskId: string): Promise<TaskComment[]> {
  const comments = await commentRepository.findByTaskId(taskId);
  return comments;
}

/**
 * Deletes a comment.
 * @param commentId - The comment ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deleteComment(commentId: string): Promise<ServiceResult<void>> {
  const comment = await commentRepository.findById(commentId);

  if (!comment) {
    return {
      success: false,
      error: 'Comment not found',
    };
  }

  await commentRepository.deleteById(commentId);

  return {
    success: true,
  };
}
