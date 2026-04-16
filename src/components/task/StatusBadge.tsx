'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { TaskStatus } from '@/types';

interface StatusBadgeProps {
  readonly status: TaskStatus;
  readonly className?: string;
}

const statusConfig: Record<TaskStatus, { label: string; className: string }> = {
  TODO: {
    label: 'Todo',
    className: 'bg-gray-100 text-gray-800 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-200',
  },
  IN_PROGRESS: {
    label: 'In Progress',
    className:
      'bg-blue-100 text-blue-800 hover:bg-blue-100 dark:bg-blue-900 dark:text-blue-200 animate-pulse',
  },
  BLOCKED: {
    label: 'Blocked',
    className: 'bg-red-100 text-red-800 hover:bg-red-100 dark:bg-red-900 dark:text-red-200',
  },
  DONE: {
    label: 'Done',
    className:
      'bg-green-100 text-green-800 hover:bg-green-100 dark:bg-green-900 dark:text-green-200',
  },
};

/**
 * Visual status indicator badge for tasks.
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="secondary" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}
