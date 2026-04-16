'use client';

import { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { CommentItem } from './CommentItem';
import { addCommentAction } from '@/actions';
import type { TaskComment } from '@/types';

interface CommentThreadProps {
  readonly taskId: string;
  readonly comments: readonly TaskComment[];
}

/**
 * Comment thread with list of comments and add form.
 */
export function CommentThread({ taskId, comments }: CommentThreadProps) {
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (): Promise<void> => {
    if (!content.trim()) return;

    setIsLoading(true);
    try {
      const result = await addCommentAction(taskId, content);
      if (result.success) {
        setContent('');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <MessageSquare className="h-4 w-4" />
        <span>Updates ({comments.length})</span>
      </div>

      {comments.length > 0 && (
        <div className="space-y-2">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}
        </div>
      )}

      <div className="flex gap-2 items-stretch">
        <Textarea
          placeholder="Add an update... (Cmd+Enter to save)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          className="min-h-[60px] resize-none flex-1"
        />
        <Button
          variant="outline"
          onClick={handleSubmit}
          disabled={isLoading || !content.trim()}
          className="h-auto min-h-[60px] px-4"
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
