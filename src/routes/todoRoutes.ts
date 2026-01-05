import { Router } from 'express';
import { TodoController } from '@/controllers/TodoController';
import { TodoService } from '@/services/TodoService';
import { TodoRepository } from '@/repositories/TodoRepository';
import {
  validateCreateTodo,
  validateUpdateTodo,
  validateTodoId,
  validateSearchTodos,
  validateStatusParam,
  validatePriorityParam,
  handleValidationErrors
} from '@/middlewares/validation';

const todoRepository = new TodoRepository();
const todoService = new TodoService(todoRepository);
const todoController = new TodoController(todoService);

const router = Router();

router.post(
  '/',
  validateCreateTodo,
  handleValidationErrors,
  todoController.createTodo
);

router.get(
  '/',
  validateSearchTodos,
  handleValidationErrors,
  todoController.getAllTodos
);

router.get(
  '/stats',
  todoController.getDashboardStats
);

router.get(
  '/overdue',
  todoController.getOverdueTodos
);

router.get(
  '/status/:status',
  validateStatusParam,
  handleValidationErrors,
  todoController.getTodosByStatus
);

router.get(
  '/priority/:priority',
  validatePriorityParam,
  handleValidationErrors,
  todoController.getTodosByPriority
);

router.get(
  '/tags',
  handleValidationErrors,
  todoController.getTodosByTags
);

router.get(
  '/:id',
  validateTodoId,
  handleValidationErrors,
  todoController.getTodoById
);

router.put(
  '/:id',
  validateTodoId,
  validateUpdateTodo,
  handleValidationErrors,
  todoController.updateTodo
);

router.delete(
  '/:id',
  validateTodoId,
  handleValidationErrors,
  todoController.deleteTodo
);

router.patch(
  '/:id/complete',
  validateTodoId,
  handleValidationErrors,
  todoController.markAsCompleted
);

router.patch(
  '/:id/progress',
  validateTodoId,
  handleValidationErrors,
  todoController.markAsInProgress
);

router.patch(
  '/:id/cancel',
  validateTodoId,
  handleValidationErrors,
  todoController.markAsCancelled
);

export { router as todoRoutes };