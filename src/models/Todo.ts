import mongoose, { Document, Schema } from 'mongoose';
import { TodoStatus, TodoPriority } from '@/interfaces/dtos/TodoDTO';

export interface ITodo extends Document {
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: Date;
  tags: string[];
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  isOverdue: boolean;
}

const todoSchema = new Schema<ITodo>({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: Object.values(TodoStatus),
    default: TodoStatus.PENDING,
    required: true
  },
  priority: {
    type: String,
    enum: Object.values(TodoPriority),
    required: [true, 'Priority is required']
  },
  dueDate: {
    type: Date,
    validate: {
      validator: function(value: Date) {
        return !value || value > new Date();
      },
      message: 'Due date must be in the future'
    }
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  completedAt: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

todoSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate || this.status === TodoStatus.COMPLETED || this.status === TodoStatus.CANCELLED) {
    return false;
  }
  return new Date() > this.dueDate;
});

todoSchema.pre('save', function(next) {
  if (this.status === TodoStatus.COMPLETED && !this.completedAt) {
    this.completedAt = new Date();
  } else if (this.status !== TodoStatus.COMPLETED) {
    this.completedAt = undefined;
  }
  next();
});

todoSchema.index({ status: 1 });
todoSchema.index({ priority: 1 });
todoSchema.index({ dueDate: 1 });
todoSchema.index({ tags: 1 });
todoSchema.index({ createdAt: -1 });
todoSchema.index({ title: 'text', description: 'text' });

export const Todo = mongoose.model<ITodo>('Todo', todoSchema);