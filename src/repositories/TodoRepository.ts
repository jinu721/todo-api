import { ITodoRepository } from '@/interfaces/repositories/ITodoRepository';
import { CreateTodoDTO, UpdateTodoDTO, SearchTodosDTO, PaginatedTodosResponseDTO, TodoResponseDTO, TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';
import { Todo, ITodo } from '@/models/Todo';
import { AppError } from '@/utils/AppError';

export class TodoRepository implements ITodoRepository {
  
  async create(todoData: CreateTodoDTO): Promise<TodoResponseDTO> {
    const todo = await Todo.create({
      ...todoData,
      status: TodoStatus.PENDING
    });
    return this.mapToDTO(todo);
  }

  async findById(id: string): Promise<TodoResponseDTO | null> {
    const todo = await Todo.findById(id);
    return todo ? this.mapToDTO(todo) : null;
  }

  async findAll(searchParams: SearchTodosDTO): Promise<PaginatedTodosResponseDTO> {
    const {
      status,
      priority,
      isOverdue,
      tags,
      dueDateFrom,
      dueDateTo,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = searchParams;

    const filter: any = {};
    
    if (status) {
      filter.status = status;
    }
    
    if (priority) {
      filter.priority = priority;
    }
    
    if (tags && tags.length > 0) {
      filter.tags = { $in: tags };
    }

    if (dueDateFrom || dueDateTo) {
      filter.dueDate = {};
      if (dueDateFrom) filter.dueDate.$gte = dueDateFrom;
      if (dueDateTo) filter.dueDate.$lte = dueDateTo;
    }

    if (isOverdue !== undefined) {
      if (isOverdue) {
        filter.dueDate = { $lt: new Date() };
        filter.status = { $nin: [TodoStatus.COMPLETED, TodoStatus.CANCELLED] };
      }
    }

    const sortOptions: any = {};
    if (sortBy === 'priority') {
      const priorityOrder = { 'urgent': 4, 'high': 3, 'medium': 2, 'low': 1 };
      sortOptions.priority = sortOrder === 'asc' ? 1 : -1;
    } else {
      sortOptions[sortBy] = sortOrder === 'asc' ? 1 : -1;
    }

    const skip = (page - 1) * limit;
    
    const [todos, totalTodos, summary] = await Promise.all([
      Todo.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit),
      Todo.countDocuments(filter),
      this.getStatsSummary()
    ]);

    const totalPages = Math.ceil(totalTodos / limit);

    return {
      todos: todos.map(todo => this.mapToDTO(todo)),
      pagination: {
        currentPage: page,
        totalPages,
        totalTodos,
        hasNext: page < totalPages,
        hasPrev: page > 1
      },
      summary
    };
  }

  async update(id: string, updateData: UpdateTodoDTO): Promise<TodoResponseDTO | null> {
    const todo = await Todo.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    return todo ? this.mapToDTO(todo) : null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await Todo.findByIdAndDelete(id);
    return !!result;
  }

  async updateStatus(id: string, status: TodoStatus): Promise<TodoResponseDTO | null> {
    const updateData: any = { status };
    
    if (status === TodoStatus.COMPLETED) {
      updateData.completedAt = new Date();
    } else {
      updateData.$unset = { completedAt: 1 };
    }

    const todo = await Todo.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    return todo ? this.mapToDTO(todo) : null;
  }

  async findByStatus(status: TodoStatus): Promise<TodoResponseDTO[]> {
    const todos = await Todo.find({ status }).sort({ createdAt: -1 });
    return todos.map(todo => this.mapToDTO(todo));
  }

  async findByPriority(priority: TodoPriority): Promise<TodoResponseDTO[]> {
    const todos = await Todo.find({ priority }).sort({ createdAt: -1 });
    return todos.map(todo => this.mapToDTO(todo));
  }

  async findOverdueTodos(): Promise<TodoResponseDTO[]> {
    const todos = await Todo.find({
      dueDate: { $lt: new Date() },
      status: { $nin: [TodoStatus.COMPLETED, TodoStatus.CANCELLED] }
    }).sort({ dueDate: 1 });
    return todos.map(todo => this.mapToDTO(todo));
  }

  async findByTags(tags: string[]): Promise<TodoResponseDTO[]> {
    const todos = await Todo.find({ tags: { $in: tags } }).sort({ createdAt: -1 });
    return todos.map(todo => this.mapToDTO(todo));
  }

  async getStatsSummary(): Promise<{
    totalByStatus: Record<TodoStatus, number>;
    totalByPriority: Record<TodoPriority, number>;
    overdueTodos: number;
  }> {
    const [statusStats, priorityStats, overdueCount] = await Promise.all([
      Todo.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } }
      ]),
      Todo.aggregate([
        { $group: { _id: '$priority', count: { $sum: 1 } } }
      ]),
      Todo.countDocuments({
        dueDate: { $lt: new Date() },
        status: { $nin: [TodoStatus.COMPLETED, TodoStatus.CANCELLED] }
      })
    ]);

    const totalByStatus = Object.values(TodoStatus).reduce((acc, status) => {
      acc[status] = 0;
      return acc;
    }, {} as Record<TodoStatus, number>);

    const totalByPriority = Object.values(TodoPriority).reduce((acc, priority) => {
      acc[priority] = 0;
      return acc;
    }, {} as Record<TodoPriority, number>);

    statusStats.forEach((stat: any) => {
      totalByStatus[stat._id as TodoStatus] = stat.count;
    });

    priorityStats.forEach((stat: any) => {
      totalByPriority[stat._id as TodoPriority] = stat.count;
    });

    return {
      totalByStatus,
      totalByPriority,
      overdueTodos: overdueCount
    };
  }

  private mapToDTO(todo: ITodo): TodoResponseDTO {
    return {
      id: todo._id.toString(),
      title: todo.title,
      description: todo.description,
      status: todo.status,
      priority: todo.priority,
      dueDate: todo.dueDate,
      tags: todo.tags,
      isOverdue: todo.isOverdue,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
      completedAt: todo.completedAt
    };
  }
}