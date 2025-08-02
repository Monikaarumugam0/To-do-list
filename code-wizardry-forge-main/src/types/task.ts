export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'complete';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaskFilter {
  status?: 'all' | 'open' | 'complete';
  priority?: 'all' | 'low' | 'medium' | 'high';
  search?: string;
}

export type TaskFormData = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;