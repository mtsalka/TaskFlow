
# TaskFlow Pro

A full-stack task and project management application with AI-powered insights and intelligent task prioritization.

## Overview

TaskFlow Pro is a modern web application built with React and Express.js that helps you organize tasks across multiple projects. It features AI-powered task prioritization recommendations, progress tracking with celebratory animations, and a clean, mobile-responsive interface.

## Features

- **Multi-Project Organization**: Organize tasks across different projects with intuitive filtering
- **AI-Powered Insights**: Get intelligent task prioritization recommendations with OpenAI GPT-4o integration
- **Progress Celebrations**: Festive animations and completion analytics when projects finish
- **Mobile-Responsive Design**: Clean interface with hamburger menu navigation
- **Real-time Updates**: Live task management with instant UI updates
- **Secure Authentication**: Powered by Replit Auth

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library (Radix UI primitives)
- **React Query** for state management and caching
- **React Hook Form** with Zod validation
- **Framer Motion** for animations

### Backend
- **Express.js** with TypeScript
- **Drizzle ORM** for database operations
- **PostgreSQL** (Neon Database)
- **OpenAI API** for task prioritization
- **Session-based authentication**

## Getting Started

### Prerequisites
- Node.js 20+
- PostgreSQL database (configured automatically on Replit)

### Installation

1. Clone the repository or fork this Repl
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - `DATABASE_URL` - PostgreSQL connection string
   - `OPENAI_API_KEY` - OpenAI API key for AI features

4. Run database migrations:
   ```bash
   npm run db:push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Express.js backend
│   ├── routes.ts           # API route definitions
│   ├── storage.ts          # Database abstraction layer
│   └── ai-service.ts       # OpenAI integration
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Database schema and types
└── tests/                  # Test files
```

## API Endpoints

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/tasks` - Get all tasks (with project filtering)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/project_completeness` - Get project completion statistics
- `POST /api/projects/:id/ai-advice` - Get AI task prioritization

## Database Schema

### Projects Table
- `id` - Primary key
- `userId` - Foreign key to users
- `name` - Project name
- `aiRecommendation` - Cached AI recommendations

### Tasks Table
- `id` - Primary key
- `projectId` - Foreign key to projects
- `name` - Task name
- `description` - Task description
- `priority` - Priority level (1, 2, 3)
- `size` - Task size (S, M, L)
- `status` - Task status (Open, Closed)
- `createdAt` - Creation timestamp
- `completedAt` - Completion timestamp

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type checking
- `npm run db:push` - Push database schema changes
- `npm test` - Run tests

## Testing

The project includes comprehensive API testing using Vitest:

```bash
npm test
```

Tests cover CRUD operations for projects and tasks, with real database integration and proper test data isolation.

## Deployment

This application is designed to run on Replit with automatic deployment:

1. Push changes to your Repl
2. The application will automatically build and deploy
3. Access your live application via the provided URL

## AI Features

TaskFlow Pro integrates with OpenAI to provide intelligent task prioritization:

- Analyzes task names, descriptions, priorities, and sizes
- Provides emoji-enhanced recommendations
- Suggests optimal task ordering for productivity
- Cached recommendations for performance

To enable AI features, add your OpenAI API key to the Secrets tab in Replit.

## Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details
