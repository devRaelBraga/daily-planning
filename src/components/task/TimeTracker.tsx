'use client';

import { useState } from 'react';
import { Clock, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatTime } from '@/lib/utils';
import { addTimeToTaskAction } from '@/actions';

interface TimeTrackerProps {
  readonly taskId: string;
  readonly totalMinutes: number;
}

const quickAddButtons = [
  { label: '+15m', minutes: 15 },
  { label: '+30m', minutes: 30 },
  { label: '+1h', minutes: 60 },
];

/**
 * Time tracking component with quick-add buttons.
 */
export function TimeTracker({ taskId, totalMinutes }: TimeTrackerProps) {
  const [customMinutes, setCustomMinutes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddTime = async (minutes: number): Promise<void> => {
    if (minutes <= 0) return;

    setIsLoading(true);
    try {
      await addTimeToTaskAction(taskId, minutes);
      setCustomMinutes('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomAdd = async (): Promise<void> => {
    const minutes = parseInt(customMinutes, 10);
    if (!isNaN(minutes) && minutes > 0) {
      await handleAddTime(minutes);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent): void => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCustomAdd();
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm">
        <Clock className="h-4 w-4 text-muted-foreground" />
        <span className="font-medium">{formatTime(totalMinutes)}</span>
      </div>

      <div className="flex items-center gap-2">
        {quickAddButtons.map(({ label, minutes }) => (
          <Button
            key={label}
            variant="outline"
            size="sm"
            onClick={() => handleAddTime(minutes)}
            disabled={isLoading}
          >
            {label}
          </Button>
        ))}
        <Input
          type="number"
          placeholder="mins"
          value={customMinutes}
          onChange={(e) => setCustomMinutes(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-16 h-8"
          min="1"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={handleCustomAdd}
          disabled={isLoading || !customMinutes}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
