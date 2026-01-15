import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task, Column } from '../models/kanban.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly STORAGE_KEY = 'kanban_tasks';
  private tasksSubject = new BehaviorSubject<Task[]>([]);

  constructor() {
    this.loadTasks();
  }

  getTasks(): Observable<Task[]> {
    return this.tasksSubject.asObservable();
  }

  addTask(task: Omit<Task, 'id' | 'createdAt' | 'status'>): void {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      status: 'todo'
    };
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = [...currentTasks, newTask];
    this.saveTasks(updatedTasks);
  }

  updateTaskStatus(taskId: string, newStatus: Task['status']): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    );
    this.saveTasks(updatedTasks);
  }

  deleteTask(taskId: string): void {
    const currentTasks = this.tasksSubject.value;
    const updatedTasks = currentTasks.filter(t => t.id !== taskId);
    this.saveTasks(updatedTasks);
  }

  reorderTasks(tasks: Task[]): void {
    // In a real app we'd handle persistent ordering, here we just save the current array
    this.saveTasks(tasks);
  }

  exportTasks(): void {
    const currentTasks = this.tasksSubject.value;
    const data = JSON.stringify(currentTasks, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `kanban-export-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  }

  importTasks(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const tasks = JSON.parse(content);
          
          if (Array.isArray(tasks)) {
            // Basic validation: check if items look like tasks
            const validatedTasks = tasks.map((t: any) => ({
              ...t,
              createdAt: t.createdAt ? new Date(t.createdAt) : new Date()
            }));
            this.saveTasks(validatedTasks);
            resolve();
          } else {
            reject(new Error('Invalid task format'));
          }
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = () => reject(new Error('File reading error'));
      reader.readAsText(file);
    });
  }

  private loadTasks(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Date strings back to Date objects
        const tasks = parsed.map((t: any) => ({
          ...t,
          createdAt: new Date(t.createdAt)
        }));
        this.tasksSubject.next(tasks);
      } catch (e) {
        console.error('Error parsing tasks from local storage', e);
        this.tasksSubject.next([]);
      }
    } else {
      // Intial mock data
      const initialTasks: Task[] = [
        { id: '1', title: 'Setup Project', description: 'Initialize Angular and Tailwind', status: 'done', createdAt: new Date() },
        { id: '2', title: 'Create Service', description: 'Implement task management logic', status: 'doing', createdAt: new Date() },
        { id: '3', title: 'Design UI', description: 'Create beautiful Kanban components', status: 'todo', createdAt: new Date() }
      ];
      this.saveTasks(initialTasks);
    }
  }

  private saveTasks(tasks: Task[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
    this.tasksSubject.next(tasks);
  }
}
