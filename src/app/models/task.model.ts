export interface Task {
  id?: number;
  title: string;
  description: string;
  category: string;
  priority: 'baja' | 'media' | 'alta';
  status: 'pendiente' | 'completada';
  createdAt: string;
  updatedAt: string;
}

export interface TaskFilter {
  category?: string;
  priority?: string;
  status?: string;
}

export const CATEGORIES = [
  'trabajo',
  'estudios',
  'hogar',
  'personal',
  'salud',
  'otros'
];

export const PRIORITIES = [
  { value: 'baja', label: 'Baja', color: 'success' },
  { value: 'media', label: 'Media', color: 'warning' },
  { value: 'alta', label: 'Alta', color: 'danger' }
];