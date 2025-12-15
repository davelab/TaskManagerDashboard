export type Priority = "high" | "medium" | "low";

export type FilterStatus = "all" | "completed" | "incomplete";

export interface Task {
  id: number;
  title: string;
  priority: Priority;
  completed: boolean;
  createdAt: string;
}

export interface TaskFormData {
  title: string;
  priority: Priority;
}

export interface TaskStats {
  total: number;
  completed: number;
  incomplete: number;
}
