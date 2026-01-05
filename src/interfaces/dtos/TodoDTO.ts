export enum TodoStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum TodoPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export interface CreateTodoDTO {
  title: string;
  description?: string;
  priority: TodoPriority;
  dueDate?: Date;
  tags?: string[];
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
  dueDate?: Date;
  tags?: string[];
}

export interface TodoResponseDTO {
  id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: Date;
  tags: string[];
  isOverdue: boolean;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface SearchTodosDTO {
  status?: TodoStatus;
  priority?: TodoPriority;
  isOverdue?: boolean;
  tags?: string[];
  dueDateFrom?: Date;
  dueDateTo?: Date;
  page?: number;
  limit?: number;
  sortBy?: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title';
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedTodosResponseDTO {
  todos: TodoResponseDTO[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalTodos: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  summary: {
    totalByStatus: Record<TodoStatus, number>;
    totalByPriority: Record<TodoPriority, number>;
    overdueTodos: number;
  };
}