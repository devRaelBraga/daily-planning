'use server';

import { revalidatePath } from 'next/cache';
import { commentService } from '@/services';
import type { TaskComment, ServiceResult } from '@/types';

/**
 * Server action to add a comment to a task.
 * @param taskId - The task ID
 * @param content - Comment content
 * @returns ServiceResult with the created comment or an error
 */
export async function addCommentAction(
  taskId: string,
  content: string
): Promise<ServiceResult<TaskComment>> {
  const result = await commentService.addComment(taskId, content);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}

/**
 * Server action to delete a comment.
 * @param commentId - The comment ID to delete
 * @returns ServiceResult indicating success or failure
 */
export async function deleteCommentAction(commentId: string): Promise<ServiceResult<void>> {
  const result = await commentService.deleteComment(commentId);

  if (result.success) {
    revalidatePath('/');
  }

  return result;
}
