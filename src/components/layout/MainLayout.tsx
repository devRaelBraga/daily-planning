import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { DailyPlanning } from '@/types';

interface MainLayoutProps {
  readonly children: React.ReactNode;
  readonly plannings: readonly DailyPlanning[];
  readonly selectedDate: Date;
}

/**
 * Main two-column layout with sidebar and content area.
 */
export function MainLayout({ children, plannings, selectedDate }: MainLayoutProps) {
  return (
    <div className="flex h-screen flex-col">
      <Header currentDate={selectedDate} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar plannings={plannings} selectedDate={selectedDate} />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
