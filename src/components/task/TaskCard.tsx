'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { StatusBadge } from './StatusBadge';
import { InlineStatusSelect } from './InlineStatusSelect';
import { CategoryBadge } from './CategoryBadge';
import { TimeTracker } from './TimeTracker';
import { CommentThread } from './CommentThread';
import { cn, formatTime } from '@/lib/utils';
import { updateTaskAction, deleteTaskAction } from '@/actions';
import type { TaskWithComments, TaskStatus } from '@/types';

interface TaskCardProps {
  readonly task: TaskWithComments;
}

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'TODO', label: 'Todo' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'BLOCKED', label: 'Blocked' },
  { value: 'DONE', label: 'Done' },
];

/**
 * Expandable task card with inline editing.
 */
export function TaskCard({ task }: TaskCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [category, setCategory] = useState(task.category || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleStatusChange = async (status: TaskStatus): Promise<void> => {
    setIsLoading(true);
    try {
      await updateTaskAction(task.id, { status });
    } finally {
      setIsLoading(false);
    }
  };

  const handleTitleSave = async (): Promise<void> => {
    if (!title.trim() || title === task.title) {
      setTitle(task.title);
      setIsEditingTitle(false);
      return;
    }

    setIsLoading(true);
    try {
      await updateTaskAction(task.id, { title });
      setIsEditingTitle(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      handleTitleSave();
    } else if (e.key === 'Escape') {
      setTitle(task.title);
      setIsEditingTitle(false);
    }
  };

  const handleFieldSave = async (
    field: 'description' | 'category',
    value: string
  ): Promise<void> => {
    const currentValue = field === 'description' ? task.description : task.category;
    if (value === currentValue) return;

    setIsLoading(true);
    try {
      await updateTaskAction(task.id, { [field]: value || null });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (): Promise<void> => {
    if (!confirm('Are you sure you want to delete this task?')) return;

    setIsLoading(true);
    try {
      await deleteTaskAction(task.id);
    } finally {
      setIsLoading(false);
    }
  };

  const isDone = task.status === 'DONE';

  return (
    <Card className={cn(isDone && 'opacity-60')}>
      <CardHeader className="pb-2">
        <div className="flex items-start gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 shrink-0"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>

          <div className="flex-1 min-w-0">
            {isEditingTitle ? (
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleTitleSave}
                onKeyDown={handleTitleKeyDown}
                autoFocus
                className="h-auto py-0.5"
              />
            ) : (
              <h3
                className={cn(
                  'font-medium cursor-pointer hover:text-primary truncate',
                  isDone && 'line-through'
                )}
                onClick={() => setIsEditingTitle(true)}
              >
                {task.title}
              </h3>
            )}

            <div className="flex flex-wrap items-center gap-2 mt-1">
              <InlineStatusSelect taskId={task.id} status={task.status} disabled={isLoading} />
              {task.category && <CategoryBadge category={task.category} />}
              <span className="text-xs text-muted-foreground">
                {formatTime(task.totalTimeSpentMinutes)}
              </span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 shrink-0"
            onClick={handleDelete}
            disabled={isLoading}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div>
              <label className="text-xs text-muted-foreground">Status</label>
              <Select
                value={task.status}
                onValueChange={(value) => handleStatusChange(value as TaskStatus)}
                disabled={isLoading}
              >
                <SelectTrigger className="w-40 mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs text-muted-foreground">Category</label>
              <Input
                placeholder="e.g., BFF, Keystore"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                onBlur={() => handleFieldSave('category', category)}
                className="mt-1"
              />
            </div>

            <div>
              <label className="text-xs text-muted-foreground">Description</label>
              <Textarea
                placeholder="Task description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => handleFieldSave('description', description)}
                className="mt-1 min-h-[60px]"
              />
            </div>
          </div>

          <TimeTracker taskId={task.id} totalMinutes={task.totalTimeSpentMinutes} />

          <CommentThread taskId={task.id} comments={task.comments} />
        </CardContent>
      )}
    </Card>
  );
}
