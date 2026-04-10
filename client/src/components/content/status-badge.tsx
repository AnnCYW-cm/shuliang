import { cn } from "@/lib/utils";
import type { ContentStatus } from "@/lib/types";

const STATUS_STYLES: Record<ContentStatus, { label: string; className: string }> = {
  draft: {
    label: "草稿",
    className: "bg-muted text-muted-foreground border-border",
  },
  ready: {
    label: "就绪",
    className: "bg-primary/10 text-primary border-primary/20",
  },
  published: {
    label: "已发布",
    className:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
  },
};

interface StatusBadgeProps {
  status: ContentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
