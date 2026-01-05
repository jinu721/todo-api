import { body, query, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { AppError } from '@/utils/AppError';
import { TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';

export const validateCreateTodo = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('priority')
    .notEmpty()
    .withMessage('Priority is required')
    .isIn(Object.values(TodoPriority))
    .withMessage(`Priority must be one of: ${Object.values(TodoPriority).join(', ')}`),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
    .custom((value: string) => {
      if (value && new Date(value) <= new Date()) {
        throw new Error('Due date must be in the future');
      }
      return true;
    }),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array')
    .custom((tags: string[]) => {
      if (tags && tags.some(tag => typeof tag !== 'string')) {
        throw new Error('All tags must be strings');
      }
      return true;
    })
];

export const validateUpdateTodo = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 200 })
    .withMessage('Title cannot exceed 200 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('status')
    .optional()
    .isIn(Object.values(TodoStatus))
    .withMessage(`Status must be one of: ${Object.values(TodoStatus).join(', ')}`),
  body('priority')
    .optional()
    .isIn(Object.values(TodoPriority))
    .withMessage(`Priority must be one of: ${Object.values(TodoPriority).join(', ')}`),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
    .custom((value: string) => {
      if (value && new Date(value) <= new Date()) {
        throw new Error('Due date must be in the future');
      }
      return true;
    }),
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array')
];

export const validateTodoId = [
  param('id')
    .isMongoId()
    .withMessage('Invalid todo ID format')
];

export const validateSearchTodos = [
  query('status')
    .optional()
    .isIn(Object.values(TodoStatus))
    .withMessage(`Status must be one of: ${Object.values(TodoStatus).join(', ')}`),
  query('priority')
    .optional()
    .isIn(Object.values(TodoPriority))
    .withMessage(`Priority must be one of: ${Object.values(TodoPriority).join(', ')}`),
  query('isOverdue')
    .optional()
    .isBoolean()
    .withMessage('isOverdue must be a boolean'),
  query('dueDateFrom')
    .optional()
    .isISO8601()
    .withMessage('dueDateFrom must be a valid date'),
  query('dueDateTo')
    .optional()
    .isISO8601()
    .withMessage('dueDateTo must be a valid date'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('sortBy')
    .optional()
    .isIn(['createdAt', 'updatedAt', 'dueDate', 'priority', 'title'])
    .withMessage('SortBy must be one of: createdAt, updatedAt, dueDate, priority, title'),
  query('sortOrder')
    .optional()
    .isIn(['asc', 'desc'])
    .withMessage('SortOrder must be either asc or desc')
];

export const validateStatusParam = [
  param('status')
    .isIn(Object.values(TodoStatus))
    .withMessage(`Status must be one of: ${Object.values(TodoStatus).join(', ')}`)
];

export const validatePriorityParam = [
  param('priority')
    .isIn(Object.values(TodoPriority))
    .withMessage(`Priority must be one of: ${Object.values(TodoPriority).join(', ')}`)
];

export const handleValidationErrors = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(error => error.msg);
    throw new AppError(errorMessages.join(', '), 400);
  }
  
  next();
};