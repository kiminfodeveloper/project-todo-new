export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'doing' | 'done';
  createdAt: Date;
}

export interface Column {
  id: 'todo' | 'doing' | 'done';
  title: string;
  tasks: Task[];
}
