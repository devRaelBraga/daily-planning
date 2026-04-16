'use client';

import { useState } from 'react';
import { Trash2, Clock } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toggleMeetingDoneAction, deleteMeetingAction } from '@/actions';
import type { Meeting } from '@/types';

interface MeetingItemProps {
  readonly meeting: Meeting;
}

/**
 * Formats meeting duration in a human-readable format.
 * @param minutes - Duration in minutes
 * @returns Formatted duration string (e.g., "30m", "1h", "1h 30m")
 */
function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}m`;
}

/**
 * Single meeting item with checkbox toggle.
 */
export function MeetingItem({ meeting }: MeetingItemProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await toggleMeetingDoneAction(meeting.id);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await deleteMeetingAction(meeting.id);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="group flex items-center gap-3 py-1">
      <Checkbox checked={meeting.done} onCheckedChange={handleToggle} disabled={isLoading} />
      <div className="flex-1 min-w-0">
        <span
          className={cn(
            'text-sm truncate block',
            meeting.done && 'line-through text-muted-foreground'
          )}
        >
          {meeting.title}
        </span>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {meeting.time && <span>@ {meeting.time}</span>}
          {meeting.durationMinutes && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {formatDuration(meeting.durationMinutes)}
            </span>
          )}
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-6 w-6 opacity-0 group-hover:opacity-100"
        onClick={handleDelete}
        disabled={isLoading}
      >
        <Trash2 className="h-3 w-3" />
      </Button>
    </div>
  );
}
