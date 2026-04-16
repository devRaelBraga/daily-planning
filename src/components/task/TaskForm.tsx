'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createTaskAction } from '@/actions';

interface TaskFormProps {
  readonly planningId: string;
}

/**
 * Form for creating new tasks.
 */
export function TaskForm({ planningId }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (): Promise<void> => {
    if (!title.trim()) return;

    setIsLoading(true);
    try {
      const result = await createTaskAction(planningId, title);
      if (result.success) {
        setTitle('');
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
    <div className="flex gap-2">
      <Input
        placeholder="Add a new task... (Cmd+Enter to save)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
      />
      <Button onClick={handleSubmit} disabled={isLoading || !title.trim()}>
        <Plus className="h-4 w-4 mr-2" />
        Add
      </Button>
    </div>
  );
}
