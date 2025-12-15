import { DEFAULT_PRIORITY, STORAGE_KEY } from "@/constants/config";
import type { Task, TaskFormData } from "@/types/task";

export const taskService = {

  async getTasks(): Promise<Task[]> {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    try {
      return JSON.parse(stored) as Task[];
    } catch {
      console.error("Failed to parse stored tasks");
      return [];
    }
  },


  async saveTasks(tasks: Task[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },

  async createTask(data: TaskFormData): Promise<Task> {
    const tasks = await this.getTasks();
    
    const newTask: Task = {
      id: Date.now(),
      title: data.title.trim(),
      priority: data.priority || DEFAULT_PRIORITY,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    
    const updatedTasks = [newTask, ...tasks];
    await this.saveTasks(updatedTasks);
    
    return newTask;
  },
 
  async updateTask(id: number, updates: Partial<Omit<Task, "id" | "createdAt">>): Promise<Task> {
    const tasks = await this.getTasks();
    
    const taskIndex = tasks.findIndex((t) => t.id === id);
    if (taskIndex === -1) {
      throw new Error(`Task with id ${id} not found`);
    }
    
    const updatedTask = { ...tasks[taskIndex], ...updates };
    tasks[taskIndex] = updatedTask;
    
    await this.saveTasks(tasks);
    return updatedTask;
  },


  async toggleTask(id: number): Promise<Task> {
    const tasks = await this.getTasks();
    const task = tasks.find((t) => t.id === id);
    
    if (!task) {
      throw new Error(`Task with id ${id} not found`);
    }
    
    return this.updateTask(id, { completed: !task.completed });
  },

  async deleteTask(id: number): Promise<void> {
    const tasks = await this.getTasks();
    const filteredTasks = tasks.filter((t) => t.id !== id);
    
    if (filteredTasks.length === tasks.length) {
      throw new Error(`Task with id ${id} not found`);
    }
    
    await this.saveTasks(filteredTasks);
  },
};
