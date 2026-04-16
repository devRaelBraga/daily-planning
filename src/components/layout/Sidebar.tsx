'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Calendar } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn, formatDateString, formatDisplayDate, isSameDay } from '@/lib/utils';
import type { DailyPlanning } from '@/types';

interface SidebarProps {
  readonly plannings: readonly DailyPlanning[];
  readonly selectedDate?: Date;
}

/**
 * Sidebar navigation showing list of daily plannings.
 */
export function Sidebar({ plannings, selectedDate }: SidebarProps) {
  const pathname = usePathname();
  const today = new Date();

  return (
    <aside className="w-64 border-r bg-muted/30">
      <div className="p-4">
        <h2 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Calendar className="h-4 w-4" />
          Planning History
        </h2>
        <ScrollArea className="h-[calc(100vh-180px)]">
          <div className="space-y-1">
            {plannings.map((planning) => {
              const planningDate = new Date(planning.date);
              const dateString = formatDateString(planningDate);
              const isSelected = selectedDate && isSameDay(planningDate, selectedDate);
              const isToday = isSameDay(planningDate, today);

              return (
                <Link
                  key={planning.id}
                  href={`/planning/${dateString}`}
                  className={cn(
                    'block rounded-md px-3 py-2 text-sm transition-colors',
                    isSelected ? 'bg-primary text-primary-foreground' : 'hover:bg-muted',
                    isToday && !isSelected && 'font-medium'
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span>{formatDisplayDate(planningDate)}</span>
                    {isToday && (
                      <span
                        className={cn(
                          'text-xs',
                          isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground'
                        )}
                      >
                        Today
                      </span>
                    )}
                  </div>
                </Link>
              );
            })}
            {plannings.length === 0 && (
              <p className="px-3 py-2 text-sm text-muted-foreground">No plannings yet</p>
            )}
          </div>
        </ScrollArea>
      </div>
    </aside>
  );
}
