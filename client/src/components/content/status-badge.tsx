'use client';

import { STATUS_CONFIG } from '@/lib/constants';
import type { ContentStatus } from '@/lib/types';

export function StatusBadge({ status }: { status: ContentStatus }) {
  const config = STATUS_CONFIG[status];
  const dotColor: Record<ContentStatus, string> = {
    draft: 'bg-gray-400',
    ready: 'bg-blue-500',
    published: 'bg-emerald-500',
  };

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500">
      <span className={`h-2 w-2 rounded-full ${dotColor[status]}`} />
      {config.label}
    </span>
  );
}
