# Overview

This is a full-stack web application for task and project management, built with React (frontend) and Express.js (backend). It features a modern tech stack including TypeScript, Tailwind CSS, and a robust UI component library based on shadcn/ui. The backend utilizes Drizzle ORM for database operations and includes session management. Key capabilities include multi-project support, AI-powered task prioritization with OpenAI GPT-4o integration (featuring emoji-enhanced recommendations), celebratory animations upon project completion, mobile-responsive design with hamburger menu navigation, and comprehensive testing infrastructure using Vitest. The project aims to provide an intuitive and efficient platform for organizing and tracking tasks across multiple projects, enhancing user productivity with intelligent recommendations and a clean interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

The application follows a layered architecture with clear separation of concerns:

## Frontend Layer
- **Framework**: React 18 with TypeScript.
- **Styling**: Tailwind CSS with custom properties for theming.
- **UI Components**: shadcn/ui component library based on Radix UI primitives, ensuring accessibility and consistency.
- **State Management**: React Query for server state management, caching, and synchronization.
- **Core Components**:
    - **Home Component**: Manages project listing, selection, navigation, and project creation.
    - **ProjectTaskList Component**: Handles task display, filtering, progress tracking, and CRUD operations.
    - **CompletionCelebration Component**: Provides festive animations and integrates with an external API for dynamic meme generation when a project is 100% complete.
    - **AIAdvice Component**: Integrates with OpenAI for intelligent task prioritization and displays recommendations.
- **Form Handling**: React Hook Form with Zod validation.

## API Layer
- **Framework**: Express.js with TypeScript.
- **Structure**: RESTful API endpoints for managing projects, tasks, analytics, and AI services.
- **Validation**: Zod schema validation for type safety.
- **Endpoints**:
    - `/api/projects`: CRUD operations for projects.
    - `/api/tasks`: CRUD operations for tasks, with project-specific filtering.
    - `/api/project_completeness`: Provides project completion statistics.
    - `/api/projects/:id/ai-advice`: Endpoint for OpenAI task prioritization analysis.

## Service Layer
- **Interface**: Abstracted `IStorage` interface for data access, separating business logic from data persistence.
- **Operations**: Defines methods for project and task CRUD operations.

## Database Layer
- **ORM**: Drizzle ORM configured for PostgreSQL.
- **Database Provider**: Neon Database for serverless connection pooling.
- **Schema**: Includes `users`, `projects`, and `tasks` tables.
- **Relationships**: One-to-many relationship between projects and tasks.
- **Authentication**: User schema with username/password fields and session management.

## Technical Implementations & Design Choices
- **Multi-project Support**: Tasks are organized by projects with a dedicated `projects` table and foreign key relationships.
- **Task Management**: Comprehensive CRUD operations for tasks, including progress tracking and average completion time calculation.
- **Inline Editing**: Allows inline editing for project names.
- **User Interface**: Clean project list in the sidebar, project-specific task filtering, and a consistent UI through shadcn/ui.
- **Mobile Design**: Responsive layout with hamburger menu navigation, collapsible sidebar, and touch-friendly interfaces.
- **Testing Infrastructure**: Comprehensive API testing using Vitest framework with real database integration and proper test data isolation.
- **Error Handling**: Centralized middleware for robust error management.
- **Development Environment**: Vite for frontend development (HMR), tsx for backend hot reloading.

# External Dependencies

- **Database**: Neon PostgreSQL (serverless database hosting).
- **AI Service**: OpenAI API (GPT-4o model for intelligent task prioritization with emoji-enhanced recommendations).
- **Meme Generation**: Memegen.link API (dynamic celebratory meme generation).
- **UI Library**: Radix UI (primitives for shadcn/ui components).
- **Icons**: Lucide React.
- **Validation**: Zod.
- **Date Handling**: date-fns.
- **Session Management**: connect-pg-simple.
- **Testing Framework**: Vitest with Supertest for API integration testing.

# Testing Infrastructure

## Test Coverage
- **Task API Tests**: Complete CRUD operations testing (GET, POST, PATCH, DELETE)
- **Real Database Integration**: Tests run against development database with proper data isolation
- **Authentication Mocking**: Simulated user authentication for protected endpoints
- **Data Safety**: Test data uses `TEST_` prefixes and is automatically cleaned up

## Test Results
- ✅ 8/8 tests passing
- ✅ All core task management operations validated
- ✅ Error handling and edge cases covered
- ✅ Database constraints and validation tested

## Test Execution
Run tests with: `NODE_ENV=test npx vitest run`
Detailed documentation available in `TESTING.md`