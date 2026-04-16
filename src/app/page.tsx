import { redirect } from 'next/navigation';
import { formatDateString } from '@/lib/utils';

/**
 * Root page - redirects to today's planning.
 */
export default function HomePage(): never {
  const today = formatDateString(new Date());
  redirect(`/planning/${today}`);
}
