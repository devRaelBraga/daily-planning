'use client';

import { CalendarDays } from 'lucide-react';
import { formatDisplayDate } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  readonly currentDate: Date;
}

/**
 * App header with title, current date display, and theme toggle.
 */
export function Header({ currentDate }: HeaderProps) {
  return (
    <header className="border-b bg-background px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold">daily</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">{formatDisplayDate(currentDate)}</div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
