import { Injectable } from '@angular/core';
import { IDatabaseService, Task } from './db.types';

@Injectable({ providedIn: 'root' })
export class WebMockDatabaseService implements IDatabaseService {
  private data: Task[] = [];
  private autoId = 1;

  async init(): Promise<void> { 
    // No-op for web mock
    console.log('WebMockDatabaseService initialized');
  }

  async createTask(t: Task): Promise<number> {
    const id = this.autoId++;
    const created_at = t.created_at ?? new Date().toISOString();
    this.data.unshift({ ...t, id, created_at });
    return id;
  }

  async listTasks(f?: {estado?: string}): Promise<Task[]> {
    let rows = [...this.data];
    if (f?.estado) rows = rows.filter(r => r.estado === f.estado);
    return rows.sort((a, b) => (b.created_at > a.created_at ? 1 : -1));
  }

  async updateTask(id: number, patch: Partial<Task>): Promise<void> {
    const i = this.data.findIndex(r => r.id === id);
    if (i >= 0) this.data[i] = { ...this.data[i], ...patch };
  }

  async deleteTask(id: number): Promise<void> {
    this.data = this.data.filter(r => r.id !== id);
  }

  async clear(): Promise<void> { 
    this.data = []; 
    this.autoId = 1; 
  }
}