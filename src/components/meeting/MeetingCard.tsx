'use client';

import { CalendarClock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MeetingList } from './MeetingList';
import { MeetingForm } from './MeetingForm';
import type { Meeting } from '@/types';

interface MeetingCardProps {
  readonly planningId: string;
  readonly meetings: readonly Meeting[];
}

/**
 * Card container for meetings of the day.
 */
export function MeetingCard({ planningId, meetings }: MeetingCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <CalendarClock className="h-4 w-4" />
          Meetings of the Day
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <MeetingList meetings={meetings} />
        <MeetingForm planningId={planningId} />
      </CardContent>
    </Card>
  );
}
