'use client';

import { useState } from 'react';
import { TaskList } from '@/components/task/TaskList';
import { TaskForm } from '@/components/task/TaskForm';
import { MeetingCard } from '@/components/meeting/MeetingCard';
import { SlackExportButton } from '@/components/export/SlackExportButton';
import { RolloverDialog } from './RolloverDialog';
import { Button } from '@/components/ui/button';
import { ListTodo, Trash2 } from 'lucide-react';
import { formatDisplayDate } from '@/lib/utils';
import type { DailyPlanningWithRelations, Task } from '@/types';

interface PlanningViewProps {
  readonly planning: DailyPlanningWithRelations;
  readonly rolloverTasks: readonly Task[];
  readonly onDeletePlanning: () => void;
}

/**
 * Main planning view showing tasks, meetings, and actions.
 */
export function PlanningView({ planning, rolloverTasks, onDeletePlanning }: PlanningViewProps) {
  const [showRolloverDialog, setShowRolloverDialog] = useState(false);

  const hasRolloverTasks = rolloverTasks.length > 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{formatDisplayDate(new Date(planning.date))}</h1>
          <p className="text-sm text-muted-foreground">
            {planning.tasks.length} tasks, {planning.meetings.length} meetings
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasRolloverTasks && (
            <Button variant="outline" onClick={() => setShowRolloverDialog(true)}>
              <ListTodo className="mr-2 h-4 w-4" />
              Import Pending Tasks ({rolloverTasks.length})
            </Button>
          )}
          <SlackExportButton planningId={planning.id} />
          <Button variant="ghost" size="icon" onClick={onDeletePlanning}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <TaskForm planningId={planning.id} />
          <TaskList tasks={planning.tasks} />
        </div>
        <div>
          <MeetingCard planningId={planning.id} meetings={planning.meetings} />
        </div>
      </div>

      {hasRolloverTasks && (
        <RolloverDialog
          open={showRolloverDialog}
          onOpenChange={setShowRolloverDialog}
          tasks={rolloverTasks}
          targetPlanningId={planning.id}
        />
      )}
    </div>
  );
}
