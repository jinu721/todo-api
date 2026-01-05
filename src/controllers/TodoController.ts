import { Request, Response } from 'express';
import { ITodoService } from '@/interfaces/services/ITodoService';
import { CreateTodoDTO, UpdateTodoDTO, SearchTodosDTO, TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';
import { asyncHandler } from '@/utils/asyncHandler';

export class TodoController {
  constructor(private todoService: ITodoService) {}

  createTodo = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const todoData: CreateTodoDTO = req.body;
    const todo = await this.todoService.createTodo(todoData);
    
    res.status(201).json({
      success: true,
      data: todo
    });
  });

  getTodoById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const todo = await this.todoService.getTodoById(id);
    
    res.status(200).json({
      success: true,
      data: todo
    });
  });

  getAllTodos = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const searchParams: SearchTodosDTO = {
      status: req.query.status as TodoStatus,
      priority: req.query.priority as TodoPriority,
      isOverdue: req.query.isOverdue === 'true',
      tags: req.query.tags ? (req.query.tags as string).split(',') : undefined,
      dueDateFrom: req.query.dueDateFrom ? new Date(req.query.dueDateFrom as string) : undefined,
      dueDateTo: req.query.dueDateTo ? new Date(req.query.dueDateTo as string) : undefined,
      page: req.query.page ? parseInt(req.query.page as string) : 1,
      limit: req.query.limit ? parseInt(req.query.limit as string) : 10,
      sortBy: req.query.sortBy as 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title',
      sortOrder: req.query.sortOrder as 'asc' | 'desc'
    };
    
    const result = await this.todoService.getAllTodos(searchParams);
    
    res.status(200).json({
      success: true,
      data: result
    });
  });

  updateTodo = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const updateData: UpdateTodoDTO = req.body;
    
    const todo = await this.todoService.updateTodo(id, updateData);
    
    res.status(200).json({
      success: true,
      data: todo
    });
  });

  deleteTodo = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    await this.todoService.deleteTodo(id);
    
    res.status(200).json({
      success: true,
      message: 'Todo deleted successfully'
    });
  });

  markAsCompleted = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const todo = await this.todoService.markAsCompleted(id);
    
    res.status(200).json({
      success: true,
      data: todo
    });
  });

  markAsInProgress = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const todo = await this.todoService.markAsInProgress(id);
    
    res.status(200).json({
      success: true,
      data: todo
    });
  });

  markAsCancelled = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const todo = await this.todoService.markAsCancelled(id);
    
    res.status(200).json({
      success: true,
      data: todo
    });
  });

  getTodosByStatus = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { status } = req.params;
    const todos = await this.todoService.getTodosByStatus(status as TodoStatus);
    
    res.status(200).json({
      success: true,
      data: todos
    });
  });

  getTodosByPriority = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { priority } = req.params;
    const todos = await this.todoService.getTodosByPriority(priority as TodoPriority);
    
    res.status(200).json({
      success: true,
      data: todos
    });
  });

  getOverdueTodos = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const todos = await this.todoService.getOverdueTodos();
    
    res.status(200).json({
      success: true,
      data: todos
    });
  });

  getTodosByTags = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { tags } = req.query;
    const tagArray = (tags as string).split(',');
    const todos = await this.todoService.getTodosByTags(tagArray);
    
    res.status(200).json({
      success: true,
      data: todos
    });
  });

  getDashboardStats = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const stats = await this.todoService.getDashboardStats();
    
    res.status(200).json({
      success: true,
      data: stats
    });
  });
}