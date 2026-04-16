'use client';

import { CalendarPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDisplayDate } from '@/lib/utils';

interface EmptyStateProps {
  readonly date: Date;
  readonly onCreatePlanning: () => void;
  readonly isLoading?: boolean;
}

/**
 * Empty state shown when no planning exists for the selected date.
 */
export function EmptyState({ date, onCreatePlanning, isLoading }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="rounded-full bg-muted p-4">
          <CalendarPlus className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-lg font-semibold">No Planning for {formatDisplayDate(date)}</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Start your day by creating a planning
          </p>
        </div>
        <Button onClick={onCreatePlanning} disabled={isLoading} size="lg">
          {isLoading ? 'Creating...' : "Start Today's Planning"}
        </Button>
      </div>
    </div>
  );
}
