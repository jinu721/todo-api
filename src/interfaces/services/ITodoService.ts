import { CreateTodoDTO, UpdateTodoDTO, SearchTodosDTO, PaginatedTodosResponseDTO, TodoResponseDTO, TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';

export interface ITodoService {
  createTodo(todoData: CreateTodoDTO): Promise<TodoResponseDTO>;
  getTodoById(id: string): Promise<TodoResponseDTO>;
  getAllTodos(searchParams: SearchTodosDTO): Promise<PaginatedTodosResponseDTO>;
  updateTodo(id: string, updateData: UpdateTodoDTO): Promise<TodoResponseDTO>;
  deleteTodo(id: string): Promise<void>;
  markAsCompleted(id: string): Promise<TodoResponseDTO>;
  markAsInProgress(id: string): Promise<TodoResponseDTO>;
  markAsCancelled(id: string): Promise<TodoResponseDTO>;
  getTodosByStatus(status: TodoStatus): Promise<TodoResponseDTO[]>;
  getTodosByPriority(priority: TodoPriority): Promise<TodoResponseDTO[]>;
  getOverdueTodos(): Promise<TodoResponseDTO[]>;
  getTodosByTags(tags: string[]): Promise<TodoResponseDTO[]>;
  getDashboardStats(): Promise<{
    totalByStatus: Record<TodoStatus, number>;
    totalByPriority: Record<TodoPriority, number>;
    overdueTodos: number;
  }>;
}