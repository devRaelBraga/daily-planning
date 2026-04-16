'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface CategoryBadgeProps {
  readonly category: string;
  readonly className?: string;
}

/**
 * Badge displaying task category.
 */
export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <Badge variant="outline" className={cn('text-xs', className)}>
      {category}
    </Badge>
  );
}
