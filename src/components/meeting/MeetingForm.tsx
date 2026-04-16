'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createMeetingAction } from '@/actions';

interface MeetingFormProps {
  readonly planningId: string;
}

/**
 * Form for adding new meetings.
 */
export function MeetingForm({ planningId }: MeetingFormProps) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (): Promise<void> => {
    if (!title.trim()) return;

    setIsLoading(true);
    try {
      const durationMinutes = duration ? parseInt(duration, 10) : undefined;
      const result = await createMeetingAction(
        planningId,
        title,
        time || undefined,
        isNaN(durationMinutes as number) ? undefined : durationMinutes
      );
      if (result.success) {
        setTitle('');
        setTime('');
        setDuration('');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  return (
    <div className="space-y-2">
      <Input
        placeholder="Meeting title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
      />
      <div className="flex gap-2">
        <Input
          placeholder="Time (e.g., 10:00)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-28"
        />
        <Input
          placeholder="Duration (min)"
          value={duration}
          onChange={(e) => setDuration(e.target.value.replace(/\D/g, ''))}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-28"
          type="text"
          inputMode="numeric"
        />
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !title.trim()}
          size="sm"
          className="flex-1"
        >
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>
    </div>
  );
}
