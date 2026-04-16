'use client';

import { MeetingItem } from './MeetingItem';
import type { Meeting } from '@/types';

interface MeetingListProps {
  readonly meetings: readonly Meeting[];
}

/**
 * List of meetings.
 */
export function MeetingList({ meetings }: MeetingListProps) {
  if (meetings.length === 0) {
    return <p className="text-sm text-muted-foreground text-center py-2">No meetings yet</p>;
  }

  return (
    <div className="space-y-1">
      {meetings.map((meeting) => (
        <MeetingItem key={meeting.id} meeting={meeting} />
      ))}
    </div>
  );
}
