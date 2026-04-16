'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { StatusBadge } from '@/components/task/StatusBadge';
import { rolloverTasksAction } from '@/actions';
import type { Task } from '@/types';

interface RolloverDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly tasks: readonly Task[];
  readonly targetPlanningId: string;
}

/**
 * Dialog for selecting and importing pending tasks from the previous day.
 */
export function RolloverDialog({
  open,
  onOpenChange,
  tasks,
  targetPlanningId,
}: RolloverDialogProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(tasks.map((t) => t.id)));
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = (taskId: string): void => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(taskId)) {
      newSelected.delete(taskId);
    } else {
      newSelected.add(taskId);
    }
    setSelectedIds(newSelected);
  };

  const handleSelectAll = (): void => {
    if (selectedIds.size === tasks.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(tasks.map((t) => t.id)));
    }
  };

  const handleRollover = async (): Promise<void> => {
    if (selectedIds.size === 0) return;

    setIsLoading(true);
    try {
      const result = await rolloverTasksAction(targetPlanningId, Array.from(selectedIds));
      if (result.success) {
        onOpenChange(false);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Import Pending Tasks</DialogTitle>
          <DialogDescription>
            Select tasks from the previous workday to import into today&apos;s planning.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-2">
            <Button variant="ghost" size="sm" onClick={handleSelectAll}>
              {selectedIds.size === tasks.length ? 'Deselect All' : 'Select All'}
            </Button>
            <span className="text-sm text-muted-foreground">
              {selectedIds.size} of {tasks.length} selected
            </span>
          </div>

          <div className="max-h-64 space-y-2 overflow-y-auto">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex cursor-pointer items-center gap-3 rounded-md border p-3 hover:bg-muted/50"
              >
                <Checkbox
                  checked={selectedIds.has(task.id)}
                  onCheckedChange={() => handleToggle(task.id)}
                />
                <div className="flex-1 min-w-0">
                  <p className="truncate text-sm font-medium">{task.title}</p>
                  {task.category && (
                    <p className="text-xs text-muted-foreground">{task.category}</p>
                  )}
                </div>
                <StatusBadge status={task.status} />
              </label>
            ))}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleRollover} disabled={isLoading || selectedIds.size === 0}>
            {isLoading ? 'Importing...' : `Import ${selectedIds.size} Tasks`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
