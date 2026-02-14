export type Category = 'Work' | 'Personal' | 'Urgent';

export type Priority = 'low' | 'medium' | 'high';

export type Task = {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
};

export type Filters = {
  query: string;
  priority: Priority | 'all';
};

export type SortKey =
  | 'createdAt_desc'
  | 'createdAt_asc'
  | 'priority_desc'
  | 'priority_asc'
  | 'title_asc'
  | 'title_desc';

export type PersistedState = {
  version: 1;
  tasks: Task[];
  activeCategory: Category;
};
