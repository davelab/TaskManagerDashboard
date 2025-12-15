import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Priority, TaskFormData } from "@/types/task";
import { cn } from "@/lib/utils";
import { PRIORITY_COLORS } from "@/constants/ui";
import { DEFAULT_PRIORITY } from "@/constants/config";

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => Promise<void>;
  isSubmitting?: boolean;
  className?: string;
}



export function TaskForm({ onSubmit, isSubmitting = false, className }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>(DEFAULT_PRIORITY);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    try {
      await onSubmit({ title: title.trim(), priority });
      setTitle("");
      setPriority(DEFAULT_PRIORITY);
    } catch {
      console.error("failed to add task");
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className={cn("flex flex-col sm:flex-row gap-3", className)}
    >
      <Input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isSubmitting}
        className="flex-1"
      />
      
      <Select 
        value={priority} 
        onValueChange={(value: Priority) => setPriority(value)}
        disabled={isSubmitting}
      >
        <SelectTrigger className="w-full sm:w-[140px]">
          <SelectValue>
            <span className={cn("font-medium", PRIORITY_COLORS[priority])}>
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="high">
            <span className={cn("font-medium", PRIORITY_COLORS.high)}>High</span>
          </SelectItem>
          <SelectItem value="medium">
            <span className={cn("font-medium", PRIORITY_COLORS.medium)}>Medium</span>
          </SelectItem>
          <SelectItem value="low">
            <span className={cn("font-medium", PRIORITY_COLORS.low)}>Low</span>
          </SelectItem>
        </SelectContent>
      </Select>

      <Button 
        type="submit" 
        disabled={!title.trim() || isSubmitting}
        className="sm:w-auto"
      >
        <Plus className="w-4 h-4 mr-2" />
        Add Task
      </Button>
    </form>
  );
}
