import { useState, useEffect, useCallback, useMemo } from "react";
import type { Task, TaskFormData, FilterStatus, TaskStats } from "@/types/task";
import { taskService } from "@/services/taskService";

interface UseTasksReturn {
  tasks: Task[];
  filteredTasks: Task[];
  stats: TaskStats;
  isLoading: boolean;
  isOperating: boolean;
  error: string | null;
  searchQuery: string;
  filterStatus: FilterStatus;
  setSearchQuery: (query: string) => void;
  setFilterStatus: (status: FilterStatus) => void;
  addTask: (data: TaskFormData) => Promise<void>;
  updateTask: (id: number, title: string) => Promise<void>;
  toggleTask: (id: number) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
}

export function useTasks(): UseTasksReturn {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOperating, setIsOperating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setIsLoading(true);
        const loadedTasks = await taskService.getTasks();
        setTasks(loadedTasks);
        setError(null);
      } catch (err) {
        setError("Failed to load tasks");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    loadTasks();
  }, []);

  const stats = useMemo<TaskStats>(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total: tasks.length,
      completed,
      incomplete: tasks.length - completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = searchQuery === "" || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = 
        filterStatus === "all" ||
        (filterStatus === "completed" && task.completed) ||
        (filterStatus === "incomplete" && !task.completed);
      
      return matchesSearch && matchesStatus;
    });
  }, [tasks, searchQuery, filterStatus]);

  const addTask = useCallback(async (data: TaskFormData) => {
    try {
      setIsOperating(true);
      const newTask = await taskService.createTask(data);
      setTasks((prev) => [newTask, ...prev]);
      setError(null);
    } catch (err) {
      setError("Failed to add task");
      console.error(err);
      throw err;
    } finally {
      setIsOperating(false);
    }
  }, []);

  const updateTask = useCallback(async (id: number, title: string) => {
    try {
      setIsOperating(true);
      const updatedTask = await taskService.updateTask(id, { title });
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updatedTask : t))
      );
      setError(null);
    } catch (err) {
      setError("Failed to update task");
      console.error(err);
      throw err;
    } finally {
      setIsOperating(false);
    }
  }, []);

  const toggleTask = useCallback(async (id: number) => {
    try {
      const updatedTask = await taskService.toggleTask(id);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updatedTask : t))
      );
      setError(null);
    } catch (err) {
      setError("Failed to toggle task");
      console.error(err);
      throw err;
    }
  }, []);

  const deleteTask = useCallback(async (id: number) => {
    try {
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setError(null);
    } catch (err) {
      setError("Failed to delete task");
      console.error(err);
      throw err;
    }
  }, []);

  return {
    tasks,
    filteredTasks,
    stats,
    isLoading,
    isOperating,
    error,
    searchQuery,
    filterStatus,
    setSearchQuery,
    setFilterStatus,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
  };
}
