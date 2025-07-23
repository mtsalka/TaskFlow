# Overview

This is a full-stack web application built with React (frontend) and Express.js (backend). The application uses a modern tech stack with TypeScript, Tailwind CSS, and includes a robust UI component library based on shadcn/ui. The backend is set up with Drizzle ORM for database operations and includes session management capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **Database Connection Fix (January 2025)**: Resolved WebSocket connection issues
  - Fixed database connection by switching from WebSocket-based Pool to HTTP-based neon client  
  - Updated `server/db.ts` to use `drizzle-orm/neon-http` instead of `drizzle-orm/neon-serverless`
  - Application now successfully connects to PostgreSQL database and loads tasks
  - All API endpoints working properly with 200 status codes

- **Task Timestamp Fields (January 2025)**: Added creation and completion tracking
  - Added `createdAt` timestamp field with automatic default (now()) to tasks table
  - Added `completedAt` timestamp field (nullable) for tracking task completion time
  - Updated schema in `shared/schema.ts` and pushed changes to database via `npm run db:push`
  - Populated existing tasks with sample timestamps from past week (Jan 16-22, 2025)
  - Some tasks marked with completion times for testing (tasks 3, 5, 7)
  - Fields are database-only additions, not integrated with application code yet

- **Database Integration (January 2025)**: Successfully integrated PostgreSQL database using Neon provider
  - Replaced in-memory storage with database storage implementation
  - Updated `server/storage.ts` to use `DatabaseStorage` class with Drizzle ORM
  - Executed `npm run db:push` to create database tables
  - All user data now persists in PostgreSQL database

- **Task Database Schema (January 2025)**: Added dedicated tasks table for future integration
  - Created `tasks` table with fields: id, name, description, priority, size, status
  - Added task-related schemas and types to `shared/schema.ts`
  - Populated database with 8 test tasks from frontend (all marked as "Open" status)
  - Database is ready for future integration with the task management interface

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Routing**: Wouter for client-side routing
- **State Management**: React Query (@tanstack/react-query) for server state
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Session Management**: Built-in session handling with connect-pg-simple
- **Development**: Hot reloading with tsx

## Key Components

### Database Layer
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Centralized in `shared/schema.ts` with user and tasks tables defined
- **Migrations**: Managed through Drizzle Kit with migrations stored in `./migrations`
- **Storage Interface**: Abstracted storage layer with PostgreSQL database implementation
- **Database Provider**: Neon PostgreSQL with serverless connection pooling

### Authentication System
- User schema includes username/password fields
- Session management configured for PostgreSQL storage
- Storage interface provides user CRUD operations

### UI System
- Complete shadcn/ui component library with 40+ components
- Consistent theming with CSS custom properties
- Mobile-responsive design patterns
- Toast notifications and form validation

### API Layer
- RESTful API structure with `/api` prefix
- Centralized error handling middleware
- Request/response logging
- Type-safe API client with React Query integration

## Data Flow

1. **Client Requests**: Frontend makes API calls using the centralized `apiRequest` function
2. **Server Processing**: Express routes handle requests and interact with storage layer
3. **Database Operations**: Storage interface abstracts database operations using Drizzle ORM
4. **Response Handling**: Responses are processed through React Query for caching and state management
5. **UI Updates**: React components automatically update based on query state changes

## External Dependencies

### Core Dependencies
- **Database**: Neon PostgreSQL for serverless database hosting
- **UI Library**: Radix UI primitives for accessible components
- **Icons**: Lucide React for consistent iconography
- **Validation**: Zod for runtime type validation
- **Date Handling**: date-fns for date manipulation

### Development Tools
- **TypeScript**: Full type safety across the stack
- **ESBuild**: Fast bundling for production builds
- **Vite**: Development server with HMR
- **Tailwind CSS**: Utility-first CSS framework

## Deployment Strategy

### Build Process
1. **Frontend**: Vite builds React app to `dist/public`
2. **Backend**: ESBuild bundles server code to `dist/index.js`
3. **Database**: Drizzle migrations applied via `db:push` command

### Environment Configuration
- **Development**: Uses tsx for hot reloading and Vite dev server
- **Production**: Serves static files from Express with built frontend
- **Database**: Configurable via `DATABASE_URL` environment variable

### File Structure
- `client/`: React frontend application
- `server/`: Express backend application  
- `shared/`: Shared types and schemas
- `components.json`: shadcn/ui configuration
- `drizzle.config.ts`: Database configuration
- `vite.config.ts`: Frontend build configuration