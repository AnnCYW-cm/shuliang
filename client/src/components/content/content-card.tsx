'use client';

import Link from 'next/link';
import { format } from 'date-fns';
import { MoreHorizontal, Pencil, Trash2, Copy, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { StatusBadge } from './status-badge';
import { TRACK_LABEL } from '@/lib/constants';
import type { Content } from '@/lib/types';

interface ContentCardProps {
  content: Content;
  onDelete?: (id: string) => void;
  onCopy?: (id: string) => void;
}

export function ContentCard({ content, onDelete, onCopy }: ContentCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 transition-all hover:shadow-lg hover:border-gray-200">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <Link
          href={`/content/${content.id}`}
          className="flex-1 min-w-0 text-base font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2 leading-snug"
        >
          {content.title}
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="h-4 w-4 text-gray-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem asChild>
              <Link href={`/content/${content.id}`}>
                <Pencil className="mr-2 h-4 w-4" />
                编辑
              </Link>
            </DropdownMenuItem>
            {onCopy && (
              <DropdownMenuItem onClick={() => onCopy(content.id)}>
                <Copy className="mr-2 h-4 w-4" />
                复制文案
              </DropdownMenuItem>
            )}
            {onDelete && (
              <DropdownMenuItem
                className="text-red-600 focus:text-red-600"
                onClick={() => onDelete(content.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                删除
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Body preview */}
      {content.body && (
        <p className="mt-3 text-sm text-gray-400 line-clamp-2 leading-relaxed">
          {content.body}
        </p>
      )}

      {/* Tags */}
      {content.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {content.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block rounded-full bg-gray-50 px-2.5 py-1 text-xs text-gray-500"
            >
              #{tag}
            </span>
          ))}
          {content.tags.length > 3 && (
            <span className="text-xs text-gray-300 self-center">+{content.tags.length - 3}</span>
          )}
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="flex items-center gap-3">
          <StatusBadge status={content.status} />
          <span className="text-xs text-gray-300">
            {TRACK_LABEL[content.track]}
          </span>
          {content.ai_generated && (
            <span className="flex items-center gap-1 text-xs text-purple-400 font-medium">
              <Sparkles className="h-3.5 w-3.5" />
              AI
            </span>
          )}
        </div>
        <span className="text-xs text-gray-300">
          {format(new Date(content.updated_at), 'MM/dd HH:mm')}
        </span>
      </div>
    </div>
  );
}
