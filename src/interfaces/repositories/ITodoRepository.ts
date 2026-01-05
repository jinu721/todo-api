import { CreateTodoDTO, UpdateTodoDTO, SearchTodosDTO, PaginatedTodosResponseDTO, TodoResponseDTO, TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';

export interface ITodoRepository {
  create(todoData: CreateTodoDTO): Promise<TodoResponseDTO>;
  findById(id: string): Promise<TodoResponseDTO | null>;
  findAll(searchParams: SearchTodosDTO): Promise<PaginatedTodosResponseDTO>;
  update(id: string, updateData: UpdateTodoDTO): Promise<TodoResponseDTO | null>;
  delete(id: string): Promise<boolean>;
  updateStatus(id: string, status: TodoStatus): Promise<TodoResponseDTO | null>;
  findByStatus(status: TodoStatus): Promise<TodoResponseDTO[]>;
  findByPriority(priority: TodoPriority): Promise<TodoResponseDTO[]>;
  findOverdueTodos(): Promise<TodoResponseDTO[]>;
  findByTags(tags: string[]): Promise<TodoResponseDTO[]>;
  getStatsSummary(): Promise<{
    totalByStatus: Record<TodoStatus, number>;
    totalByPriority: Record<TodoPriority, number>;
    overdueTodos: number;
  }>;
}