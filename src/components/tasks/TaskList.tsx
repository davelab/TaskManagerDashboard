import { ClipboardList, SearchX } from "lucide-react";
import { TaskItem } from "./TaskItem";
import type { Task } from "@/types/task";
import { cn } from "@/lib/utils";

interface TaskListProps {
  tasks: Task[];
  isLoading: boolean;
  hasSearchQuery: boolean;
  onToggle: (id: number) => Promise<void>;
  onUpdate: (id: number, title: string) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
  className?: string;
}


function EmptyState({ hasSearchQuery }: { hasSearchQuery: boolean }) {
  if (hasSearchQuery) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
          <SearchX className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">
          No matching tasks
        </h3>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
        <ClipboardList className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-medium text-foreground mb-1">
        No tasks yet
      </h3>
    </div>
  );
}

export function TaskList({
  tasks,
  isLoading,
  hasSearchQuery,
  onToggle,
  onUpdate,
  onDelete,
  className,
}: TaskListProps) {
  if (isLoading) {
    return "Loading...";
  }

  if (tasks.length === 0) {
    return <EmptyState hasSearchQuery={hasSearchQuery} />;
  }

  return (
    <div className={cn("space-y-2", className)}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
