export interface Task {
  id?: number;
  title: string;
  description?: string;
  priority: 'baja' | 'media' | 'alta';
  category?: 'trabajo' | 'estudios' | 'hogar' | 'personal' | 'salud' | 'otros';
  created_at: string;
  estado: 'activa' | 'cerrada';
  // Compatibility fields for existing code
  status?: 'pendiente' | 'completada';
  createdAt?: string;
  updatedAt?: string;
}

export interface IDatabaseService {
  init(): Promise<void>;
  createTask(t: Task): Promise<number>;
  listTasks(f?: { estado?: string }): Promise<Task[]>;
  updateTask(id: number, patch: Partial<Task>): Promise<void>;
  deleteTask(id: number): Promise<void>;
  clear(): Promise<void>;
}