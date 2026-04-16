'use client';

import { formatDistanceToNow } from 'date-fns';
import type { TaskComment } from '@/types';

interface CommentItemProps {
  readonly comment: TaskComment;
}

/**
 * Single comment display with timestamp.
 */
export function CommentItem({ comment }: CommentItemProps) {
  const timeAgo = formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true });

  return (
    <div className="border-l-2 border-muted pl-3 py-1">
      <p className="text-sm whitespace-pre-wrap">{comment.content}</p>
      <p className="text-xs text-muted-foreground mt-1">{timeAgo}</p>
    </div>
  );
}
