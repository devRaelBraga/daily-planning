'use client';

import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { updateTaskAction } from '@/actions';
import type { TaskStatus } from '@/types';

interface InlineStatusSelectProps {
  readonly taskId: string;
  readonly status: TaskStatus;
  readonly disabled?: boolean;
}

const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
  TODO: {
    label: 'Todo',
    className: 'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-200',
  },
  IN_PROGRESS: {
    label: 'In Progress',
    className:
      'bg-blue-100 text-blue-800 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200 animate-pulse',
  },
  BLOCKED: {
    label: 'Blocked',
    className: 'bg-red-100 text-red-800 hover:bg-red-200 dark:bg-red-900 dark:text-red-200',
  },
  DONE: {
    label: 'Done',
    className:
      'bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900 dark:text-green-200',
  },
};

const statusOptions: { value: TaskStatus; label: string }[] = [
  { value: 'TODO', label: 'Todo' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'BLOCKED', label: 'Blocked' },
  { value: 'DONE', label: 'Done' },
];

/**
 * Inline status selector that appears as a badge but opens a dropdown on click.
 */
export function InlineStatusSelect({ taskId, status, disabled }: InlineStatusSelectProps) {
  const [isLoading, setIsLoading] = useState(false);
  const config = statusConfig[status];

  const handleStatusChange = async (newStatus: string | null): Promise<void> => {
    if (!newStatus || newStatus === status) return;

    setIsLoading(true);
    try {
      await updateTaskAction(taskId, { status: newStatus as TaskStatus });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Select value={status} onValueChange={handleStatusChange} disabled={disabled || isLoading}>
      <SelectTrigger
        className={cn(
          'h-auto w-auto border-0 p-0 shadow-none focus:ring-0 [&>svg]:hidden',
          isLoading && 'opacity-50'
        )}
      >
        <Badge
          variant="secondary"
          className={cn('cursor-pointer transition-colors', config.className)}
        >
          {config.label}
        </Badge>
      </SelectTrigger>
      <SelectContent>
        {statusOptions.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  'h-2 w-2 rounded-full',
                  option.value === 'TODO' && 'bg-gray-400',
                  option.value === 'IN_PROGRESS' && 'bg-blue-500',
                  option.value === 'BLOCKED' && 'bg-red-500',
                  option.value === 'DONE' && 'bg-green-500'
                )}
              />
              {option.label}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
