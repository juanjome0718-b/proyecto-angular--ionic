import { Injectable } from '@angular/core';
import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite';
import { IDatabaseService, Task } from './db.types';

@Injectable({ providedIn: 'root' })
export class NativeDatabaseService implements IDatabaseService {
  private sqlite: SQLiteConnection = new SQLiteConnection(CapacitorSQLite);
  private db: SQLiteDBConnection | undefined;
  private readonly dbName = 'todoapp.db';

  async init(): Promise<void> {
    try {
      // Check if database exists
      const result = await this.sqlite.isDatabase(this.dbName);
      if (!result.result) {
        // Create database if it doesn't exist
        await this.sqlite.createConnection(this.dbName, false, 'no-encryption', 1, false);
      }

      this.db = await this.sqlite.retrieveConnection(this.dbName, false);
      await this.db.open();
      
      await this.db.execute(`
        CREATE TABLE IF NOT EXISTS tasks (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT,
          priority TEXT CHECK(priority IN ('baja','media','alta')) NOT NULL,
          category TEXT CHECK(category IN ('trabajo','estudios','hogar','personal','salud','otros')),
          created_at TEXT NOT NULL,
          estado TEXT CHECK(estado IN ('activa','cerrada')) NOT NULL DEFAULT 'activa'
        );
      `);
    } catch (error) {
      console.error('Error initializing database:', error);
      throw error;
    }
  }

  async createTask(t: Task): Promise<number> {
    const sql = `INSERT INTO tasks(title,description,priority,category,created_at,estado) VALUES(?,?,?,?,?,?)`;
    const v = [
      t.title, 
      t.description ?? '', 
      t.priority, 
      t.category ?? null, 
      t.created_at ?? new Date().toISOString(), 
      t.estado ?? 'activa'
    ];
    const r = await this.db!.run(sql, v);
    return r.changes?.lastId ?? 0;
  }

  async listTasks(f?: { estado?: string }): Promise<Task[]> {
    let s = `SELECT * FROM tasks`;
    const p: any[] = [];
    if (f?.estado) {
      s += ` WHERE estado=?`;
      p.push(f.estado);
    }
    s += ` ORDER BY datetime(created_at) DESC`;
    return (await this.db!.query(s, p)).values as Task[];
  }

  async updateTask(id: number, patch: Partial<Task>): Promise<void> {
    const fields: string[] = [];
    const params: any[] = [];
    Object.entries(patch).forEach(([k, v]) => {
      fields.push(`${k}=?`);
      params.push(v);
    });
    if (!fields.length) return;
    params.push(id);
    await this.db!.run(`UPDATE tasks SET ${fields.join(', ')} WHERE id=?`, params);
  }

  async deleteTask(id: number): Promise<void> {
    await this.db!.run(`DELETE FROM tasks WHERE id=?`, [id]);
  }

  async clear(): Promise<void> {
    await this.db!.run(`DELETE FROM tasks`, []);
  }
}