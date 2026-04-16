'use client';

import { TaskCard } from './TaskCard';
import type { TaskWithComments } from '@/types';

interface TaskListProps {
  readonly tasks: readonly TaskWithComments[];
}

/**
 * Container for task cards.
 */
export function TaskList({ tasks }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No tasks yet. Add your first task above.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
