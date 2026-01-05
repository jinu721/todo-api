import { ITodoService } from '@/interfaces/services/ITodoService';
import { ITodoRepository } from '@/interfaces/repositories/ITodoRepository';
import { CreateTodoDTO, UpdateTodoDTO, SearchTodosDTO, PaginatedTodosResponseDTO, TodoResponseDTO, TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';
import { AppError } from '@/utils/AppError';

export class TodoService implements ITodoService {
  constructor(private todoRepository: ITodoRepository) {}

  async createTodo(todoData: CreateTodoDTO): Promise<TodoResponseDTO> {
    if (!todoData.title?.trim()) {
      throw new AppError('Title is required', 400);
    }
    
    if (!Object.values(TodoPriority).includes(todoData.priority)) {
      throw new AppError('Invalid priority value', 400);
    }

    if (todoData.dueDate && new Date(todoData.dueDate) <= new Date()) {
      throw new AppError('Due date must be in the future', 400);
    }

    return await this.todoRepository.create(todoData);
  }

  async getTodoById(id: string): Promise<TodoResponseDTO> {
    const todo = await this.todoRepository.findById(id);
    
    if (!todo) {
      throw new AppError('Todo not found', 404);
    }
    
    return todo;
  }

  async getAllTodos(searchParams: SearchTodosDTO): Promise<PaginatedTodosResponseDTO> {
    return await this.todoRepository.findAll(searchParams);
  }

  async updateTodo(id: string, updateData: UpdateTodoDTO): Promise<TodoResponseDTO> {
    const existingTodo = await this.todoRepository.findById(id);
    
    if (!existingTodo) {
      throw new AppError('Todo not found', 404);
    }

    if (updateData.priority && !Object.values(TodoPriority).includes(updateData.priority)) {
      throw new AppError('Invalid priority value', 400);
    }

    if (updateData.status && !Object.values(TodoStatus).includes(updateData.status)) {
      throw new AppError('Invalid status value', 400);
    }

    if (updateData.dueDate && new Date(updateData.dueDate) <= new Date()) {
      throw new AppError('Due date must be in the future', 400);
    }

    const updatedTodo = await this.todoRepository.update(id, updateData);
    
    if (!updatedTodo) {
      throw new AppError('Failed to update todo', 500);
    }
    
    return updatedTodo;
  }

  async deleteTodo(id: string): Promise<void> {
    const existingTodo = await this.todoRepository.findById(id);
    
    if (!existingTodo) {
      throw new AppError('Todo not found', 404);
    }

    const deleted = await this.todoRepository.delete(id);
    
    if (!deleted) {
      throw new AppError('Failed to delete todo', 500);
    }
  }

  async markAsCompleted(id: string): Promise<TodoResponseDTO> {
    const existingTodo = await this.todoRepository.findById(id);
    
    if (!existingTodo) {
      throw new AppError('Todo not found', 404);
    }

    if (existingTodo.status === TodoStatus.COMPLETED) {
      throw new AppError('Todo is already completed', 400);
    }

    const updatedTodo = await this.todoRepository.updateStatus(id, TodoStatus.COMPLETED);
    
    if (!updatedTodo) {
      throw new AppError('Failed to mark todo as completed', 500);
    }
    
    return updatedTodo;
  }

  async markAsInProgress(id: string): Promise<TodoResponseDTO> {
    const existingTodo = await this.todoRepository.findById(id);
    
    if (!existingTodo) {
      throw new AppError('Todo not found', 404);
    }

    if (existingTodo.status === TodoStatus.IN_PROGRESS) {
      throw new AppError('Todo is already in progress', 400);
    }

    const updatedTodo = await this.todoRepository.updateStatus(id, TodoStatus.IN_PROGRESS);
    
    if (!updatedTodo) {
      throw new AppError('Failed to mark todo as in progress', 500);
    }
    
    return updatedTodo;
  }

  async markAsCancelled(id: string): Promise<TodoResponseDTO> {
    const existingTodo = await this.todoRepository.findById(id);
    
    if (!existingTodo) {
      throw new AppError('Todo not found', 404);
    }

    if (existingTodo.status === TodoStatus.CANCELLED) {
      throw new AppError('Todo is already cancelled', 400);
    }

    const updatedTodo = await this.todoRepository.updateStatus(id, TodoStatus.CANCELLED);
    
    if (!updatedTodo) {
      throw new AppError('Failed to mark todo as cancelled', 500);
    }
    
    return updatedTodo;
  }

  async getTodosByStatus(status: TodoStatus): Promise<TodoResponseDTO[]> {
    if (!Object.values(TodoStatus).includes(status)) {
      throw new AppError('Invalid status value', 400);
    }
    
    return await this.todoRepository.findByStatus(status);
  }

  async getTodosByPriority(priority: TodoPriority): Promise<TodoResponseDTO[]> {
    if (!Object.values(TodoPriority).includes(priority)) {
      throw new AppError('Invalid priority value', 400);
    }
    
    return await this.todoRepository.findByPriority(priority);
  }

  async getOverdueTodos(): Promise<TodoResponseDTO[]> {
    return await this.todoRepository.findOverdueTodos();
  }

  async getTodosByTags(tags: string[]): Promise<TodoResponseDTO[]> {
    if (!tags || tags.length === 0) {
      throw new AppError('At least one tag is required', 400);
    }
    
    return await this.todoRepository.findByTags(tags);
  }

  async getDashboardStats(): Promise<{
    totalByStatus: Record<TodoStatus, number>;
    totalByPriority: Record<TodoPriority, number>;
    overdueTodos: number;
  }> {
    return await this.todoRepository.getStatsSummary();
  }
}