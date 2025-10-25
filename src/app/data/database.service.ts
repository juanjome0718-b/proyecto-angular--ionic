import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { IDatabaseService, Task } from './db.types';
import { NativeDatabaseService } from './native-database.service';
import { WebMockDatabaseService } from './web-mock-database.service';

@Injectable({ providedIn: 'root' })
export class DatabaseService implements IDatabaseService {
  private impl!: IDatabaseService;
  private isDbReady: BehaviorSubject<boolean> = new BehaviorSubject(false);
  private tasksUpdated: BehaviorSubject<boolean> = new BehaviorSubject(false);

  // ✅ inyectamos ambos servicios en el constructor (contexto válido)
  constructor(
    private nativeSvc: NativeDatabaseService,
    private webMockSvc: WebMockDatabaseService
  ) {}

  // === ESTADO DE LA BASE DE DATOS ===
  getDatabaseState(): Observable<boolean> {
    return this.isDbReady.asObservable();
  }

  // === OBSERVABLE PARA CAMBIOS EN TAREAS ===
  getTasksUpdated(): Observable<boolean> {
    return this.tasksUpdated.asObservable();
  }

  private notifyTasksUpdated(): void {
    this.tasksUpdated.next(true);
  }

  async init(): Promise<void> {
    const isNative = ['android', 'ios'].includes(Capacitor.getPlatform());
    this.impl = isNative ? this.nativeSvc : this.webMockSvc;
    await this.impl.init();
    this.isDbReady.next(true);
  }

  async createTask(t: Task): Promise<number> {
    const result = await this.impl.createTask(t);
    this.notifyTasksUpdated();
    return result;
  }

  async listTasks(f?: { estado?: string }): Promise<Task[]> {
    return this.impl.listTasks(f);
  }

  async updateTask(id: number, p: Partial<Task>): Promise<void> {
    await this.impl.updateTask(id, p);
    this.notifyTasksUpdated();
  }

  async deleteTask(id: number): Promise<void> {
    await this.impl.deleteTask(id);
    this.notifyTasksUpdated();
  }

  async clear(): Promise<void> {
    await this.impl.clear();
    this.notifyTasksUpdated();
  }

  // === COMPATIBILITY METHODS FOR EXISTING CODE ===
  async initDatabase(): Promise<void> {
    return this.init();
  }

  async getTasks(categoryFilter?: string, priorityFilter?: string, statusFilter?: string): Promise<Task[]> {
    // Convert old status filter to new estado filter
    let estadoFilter: string | undefined;
    if (statusFilter === 'pendiente') estadoFilter = 'activa';
    if (statusFilter === 'completada') estadoFilter = 'cerrada';
    
    const tasks = await this.listTasks(estadoFilter ? { estado: estadoFilter } : undefined);
    
    // Apply additional filters
    return tasks.filter(task => {
      if (categoryFilter && task.category !== categoryFilter) return false;
      if (priorityFilter && task.priority !== priorityFilter) return false;
      return true;
    });
  }

  async addTask(task: Omit<Task, 'id'>): Promise<any> {
    const newTask: Task = {
      ...task,
      created_at: new Date().toISOString(),
      estado: task.status === 'completada' ? 'cerrada' : 'activa',
      description: task.description || ''
    };
    return this.createTask(newTask);
  }

  async markTaskAsCompleted(id: number): Promise<any> {
    return this.updateTask(id, { estado: 'cerrada', status: 'completada' });
  }

  async getTaskStats(): Promise<{total: number, completed: number, pending: number}> {
    const allTasks = await this.listTasks();
    const total = allTasks.length;
    const completed = allTasks.filter(t => t.estado === 'cerrada').length;
    const pending = total - completed;
    return { total, completed, pending };
  }
}