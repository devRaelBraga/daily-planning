'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlanningView } from '@/components/planning/PlanningView';
import { EmptyState } from '@/components/planning/EmptyState';
import { createPlanningAction, deletePlanningAction } from '@/actions';
import type { DailyPlanningWithRelations, Task } from '@/types';

interface PlanningPageClientProps {
  readonly planning: DailyPlanningWithRelations | null;
  readonly rolloverTasks: readonly Task[];
  readonly dateString: string;
}

/**
 * Client component for planning page interactions.
 */
export function PlanningPageClient({
  planning,
  rolloverTasks,
  dateString,
}: PlanningPageClientProps) {
  const router = useRouter();
  const [isCreating, setIsCreating] = useState(false);
  const date = new Date(dateString + 'T00:00:00');

  const handleCreatePlanning = async (): Promise<void> => {
    setIsCreating(true);
    try {
      const result = await createPlanningAction(dateString);
      if (result.success) {
        router.refresh();
      }
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeletePlanning = async (): Promise<void> => {
    if (!planning) return;

    if (
      !confirm(
        'Are you sure you want to delete this planning? All tasks and meetings will be lost.'
      )
    ) {
      return;
    }

    const result = await deletePlanningAction(planning.id);
    if (result.success) {
      router.refresh();
    }
  };

  if (!planning) {
    return (
      <EmptyState date={date} onCreatePlanning={handleCreatePlanning} isLoading={isCreating} />
    );
  }

  return (
    <PlanningView
      planning={planning}
      rolloverTasks={rolloverTasks}
      onDeletePlanning={handleDeletePlanning}
    />
  );
}
