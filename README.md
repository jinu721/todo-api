# Todo API with Priority & Status

A comprehensive RESTful API for managing todos with advanced priority levels, status tracking, and deadline management.

## Features

- **CRUD Operations** - Create, read, update, delete todos
- **Priority Management** - Low, Medium, High, Urgent priorities
- **Status Tracking** - Pending, In Progress, Completed, Cancelled
- **Deadline Management** - Due dates with overdue detection
- **Tag System** - Organize todos with custom tags
- **Advanced Filtering** - Filter by status, priority, tags, dates
- **Dashboard Stats** - Summary statistics and analytics
- **Clean Architecture** - Dependency injection, SOLID principles
- **TypeScript** - Strict typing throughout

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB with Mongoose
- JWT Authentication (ready for implementation)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your MongoDB connection string

5. Start development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Base URL: `http://localhost:3001/api/v1`

### Health Check
- **GET** `/health` - Check API status

### Todos

#### Basic CRUD
- **POST** `/todos` - Create a new todo
- **GET** `/todos` - Get all todos (with filtering & pagination)
- **GET** `/todos/:id` - Get todo by ID
- **PUT** `/todos/:id` - Update todo by ID
- **DELETE** `/todos/:id` - Delete todo by ID

#### Status Management
- **PATCH** `/todos/:id/complete` - Mark todo as completed
- **PATCH** `/todos/:id/progress` - Mark todo as in progress
- **PATCH** `/todos/:id/cancel` - Mark todo as cancelled

#### Filtering & Analytics
- **GET** `/todos/status/:status` - Get todos by status
- **GET** `/todos/priority/:priority` - Get todos by priority
- **GET** `/todos/overdue` - Get overdue todos
- **GET** `/todos/tags?tags=tag1,tag2` - Get todos by tags
- **GET** `/todos/stats` - Get dashboard statistics

## Request/Response Examples

### Create Todo
```http
POST /api/v1/todos
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive API documentation with examples",
  "priority": "high",
  "dueDate": "2024-01-10T18:00:00.000Z",
  "tags": ["work", "documentation", "urgent"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "title": "Complete project documentation",
    "description": "Write comprehensive API documentation with examples",
    "status": "pending",
    "priority": "high",
    "dueDate": "2024-01-10T18:00:00.000Z",
    "tags": ["work", "documentation", "urgent"],
    "isOverdue": false,
    "createdAt": "2024-01-05T10:30:00.000Z",
    "updatedAt": "2024-01-05T10:30:00.000Z"
  }
}
```

### Get All Todos (with filtering)
```http
GET /api/v1/todos?status=pending&priority=high&page=1&limit=10&sortBy=dueDate&sortOrder=asc
```

**Response:**
```json
{
  "success": true,
  "data": {
    "todos": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 3,
      "totalTodos": 25,
      "hasNext": true,
      "hasPrev": false
    },
    "summary": {
      "totalByStatus": {
        "pending": 15,
        "in_progress": 8,
        "completed": 12,
        "cancelled": 2
      },
      "totalByPriority": {
        "low": 5,
        "medium": 12,
        "high": 15,
        "urgent": 5
      },
      "overdueTodos": 3
    }
  }
}
```

### Mark as Completed
```http
PATCH /api/v1/todos/64f8a1b2c3d4e5f6a7b8c9d0/complete
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "title": "Complete project documentation",
    "status": "completed",
    "priority": "high",
    "completedAt": "2024-01-05T15:30:00.000Z",
    ...
  }
}
```

### Get Dashboard Stats
```http
GET /api/v1/todos/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalByStatus": {
      "pending": 15,
      "in_progress": 8,
      "completed": 12,
      "cancelled": 2
    },
    "totalByPriority": {
      "low": 5,
      "medium": 12,
      "high": 15,
      "urgent": 5
    },
    "overdueTodos": 3
  }
}
```

### Get Overdue Todos
```http
GET /api/v1/todos/overdue
```

### Filter by Priority
```http
GET /api/v1/todos/priority/urgent
```

### Filter by Status
```http
GET /api/v1/todos/status/in_progress
```

### Filter by Tags
```http
GET /api/v1/todos/tags?tags=work,urgent
```

### Advanced Filtering
```http
GET /api/v1/todos?priority=high&isOverdue=true&dueDateFrom=2024-01-01&dueDateTo=2024-01-31
```

## Data Models

### Todo Status Enum
- `pending` - Todo is created but not started
- `in_progress` - Todo is being worked on
- `completed` - Todo is finished
- `cancelled` - Todo is cancelled/abandoned

### Todo Priority Enum
- `low` - Low priority task
- `medium` - Medium priority task
- `high` - High priority task
- `urgent` - Urgent/critical task

### Todo Fields
- `title` (required) - Todo title (max 200 chars)
- `description` (optional) - Detailed description (max 1000 chars)
- `status` - Current status (auto-set to pending)
- `priority` (required) - Priority level
- `dueDate` (optional) - Due date (must be future date)
- `tags` (optional) - Array of string tags
- `isOverdue` (computed) - Whether todo is overdue
- `completedAt` (auto-set) - When todo was completed
- `createdAt` (auto-set) - Creation timestamp
- `updatedAt` (auto-set) - Last update timestamp

## Query Parameters

### Filtering
- `status` - Filter by status
- `priority` - Filter by priority
- `isOverdue` - Filter overdue todos (true/false)
- `tags` - Filter by tags (comma-separated)
- `dueDateFrom` - Filter todos due after this date
- `dueDateTo` - Filter todos due before this date

### Pagination & Sorting
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 100)
- `sortBy` - Sort field (createdAt, updatedAt, dueDate, priority, title)
- `sortOrder` - Sort direction (asc, desc)

## Architecture

The project follows Clean Architecture principles:

```
src/
├── config/          # Database and app configuration
├── controllers/     # HTTP request handlers
├── interfaces/      # TypeScript interfaces and contracts
│   ├── dtos/       # Data Transfer Objects
│   ├── repositories/# Repository interfaces
│   └── services/   # Service interfaces
├── middlewares/     # Express middlewares
├── models/         # Mongoose models
├── repositories/   # Data access layer
├── routes/         # Express routes
├── services/       # Business logic layer
└── utils/          # Utility functions
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

## Features Highlights

### Smart Overdue Detection
Automatically detects overdue todos based on due date and status.

### Priority-based Sorting
Custom sorting logic for priority levels (urgent > high > medium > low).

### Comprehensive Statistics
Dashboard provides insights into todo distribution and productivity metrics.

### Flexible Filtering
Multiple filter combinations for powerful todo management.

### Status Lifecycle Management
Dedicated endpoints for status transitions with business logic validation.