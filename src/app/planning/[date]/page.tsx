import { notFound, redirect } from 'next/navigation';
import { MainLayout } from '@/components/layout';
import { PlanningView, EmptyState } from '@/components/planning';
import { planningService, taskService } from '@/services';
import { createPlanningAction, deletePlanningAction } from '@/actions';
import { formatDateString } from '@/lib/utils';
import { PlanningPageClient } from './PlanningPageClient';

interface PageProps {
  params: Promise<{
    date: string;
  }>;
}

/**
 * Daily planning page for a specific date.
 */
export default async function PlanningPage({ params }: PageProps) {
  const { date: dateString } = await params;

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!dateRegex.test(dateString)) {
    notFound();
  }

  const date = new Date(dateString + 'T00:00:00');
  if (isNaN(date.getTime())) {
    notFound();
  }

  const plannings = await planningService.getRecentPlannings(30);
  const planning = await planningService.getPlanningByDate(date);

  let rolloverTasks: Awaited<ReturnType<typeof taskService.getRolloverTasks>> = [];
  if (planning) {
    rolloverTasks = await taskService.getRolloverTasks(date);
  }

  return (
    <MainLayout plannings={plannings} selectedDate={date}>
      <PlanningPageClient
        planning={planning}
        rolloverTasks={rolloverTasks}
        dateString={dateString}
      />
    </MainLayout>
  );
}
