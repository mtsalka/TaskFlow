# Overview

This is a full-stack web application built with React (frontend) and Express.js (backend). The application uses a modern tech stack with TypeScript, Tailwind CSS, and includes a robust UI component library based on shadcn/ui. The backend is set up with Drizzle ORM for database operations and includes session management capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **Projects Implementation (January 2025)**: Added multi-project support to task management system
  - Created `projects` table with id and name fields for organizing tasks by project
  - Added foreign key relationship from tasks to projects (project_id column)
  - Established Drizzle ORM relations between projects and tasks (one-to-many)
  - Created "Week plan" project and linked all 9 existing tasks to it
  - Added project CRUD operations to storage interface and API routes
  - Backend now supports `/api/projects` endpoints for project management
  - Task completion feature working correctly after component refactoring

- **Component Refactoring (January 2025)**: Extracted reusable ProjectTaskList component
  - Created `ProjectTaskList` component with all task management logic (progress bar, tasks, forms)
  - Refactored Home component to use ProjectTaskList for cleaner separation of concerns
  - Preserved all existing functionality including average completion time calculation
  - Component now accepts projectName prop for multi-project reusability
  - Fixed task completion API calls to send proper completed boolean values

- **Average Completion Time Feature (January 2025)**: Enhanced progress tracking
  - Added calculation of average task completion time based on createdAt/completedAt timestamps
  - Smart time formatting: displays as days (X.Xd), hours (X.Xh), or minutes (Xmin)
  - Integrated into ProgressBar component showing "X of Y tasks, average time = Z"
  - Uses real completion data from database timestamps

- **Database Connection Fix (January 2025)**: Resolved WebSocket connection issues
  - Fixed database connection by switching from WebSocket-based Pool to HTTP-based neon client  
  - Updated `server/db.ts` to use `drizzle-orm/neon-http` instead of `drizzle-orm/neon-serverless`
  - Application now successfully connects to PostgreSQL database and loads tasks
  - All API endpoints working properly with 200 status codes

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
- **ORM**: Drizzle ORM configured for PostgreSQL with relations support
- **Schema**: Centralized in `shared/schema.ts` with users, projects, and tasks tables
- **Relations**: One-to-many relationship between projects and tasks with foreign key constraints
- **Migrations**: Managed through Drizzle Kit and direct SQL for schema changes
- **Storage Interface**: Abstracted storage layer with PostgreSQL database implementation including project CRUD operations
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