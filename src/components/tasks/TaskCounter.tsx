import type { TaskStats } from "@/types/task";
import { cn } from "@/lib/utils";

interface TaskCounterProps {
  stats: TaskStats;
  className?: string;
}

export function TaskCounter({ stats, className }: TaskCounterProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-4 text-sm", className)}>
      <div className="flex items-center gap-2">
        <span className="font-medium text-foreground">{stats.total}</span>
        <span className="text-muted-foreground">Total</span>
      </div>
      
      <div className="h-4 w-px bg-border" aria-hidden="true" />
      
      <div className="flex items-center gap-2">
        <span className="font-medium text-[#16a34a]">{stats.completed}</span>
        <span className="text-muted-foreground">Completed</span>
      </div>
      
      <div className="h-4 w-px bg-border" aria-hidden="true" />
      
      <div className="flex items-center gap-2">
        <span className="font-medium text-[#6b7280]">{stats.incomplete}</span>
        <span className="text-muted-foreground">Remaining</span>
      </div>
    </div>
  );
}
